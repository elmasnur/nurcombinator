import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import Guard from '@/components/Guard';
import { Profile } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { getUserFriendlyError } from '@/lib/error-utils';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import CollectionPrivacyNotice from '@/components/CollectionPrivacyNotice';
import i18n from 'i18next';

function ProfileForm() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState('');
  const [hours, setHours] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [digestReadFailed, setDigestReadFailed] = useState(false);
  const [digestSaving, setDigestSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
      supabase.from('email_preferences').select('*').eq('user_id', user.id).maybeSingle(),
    ]).then(([{ data: profileData }, { data: prefData, error: prefError }]) => {
      if (profileData) {
        setProfile(profileData);
        setDisplayName(profileData.display_name);
        setBio(profileData.bio || '');
        setSkills((profileData.skills_tags || []).join(', '));
        setHours(profileData.availability_hours || 0);
      }
      setDigestReadFailed(Boolean(prefError));
      if (!prefError) setWeeklyDigest(prefData?.weekly_digest === true);
      setLoading(false);
    });
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from('profiles').update({
      display_name: displayName.trim(), bio: bio.trim() || null,
      skills_tags: skills.split(',').map(s => s.trim()).filter(Boolean),
      availability_hours: hours,
    }).eq('id', user.id);

    if (error) toast.error(getUserFriendlyError(error));
    else toast.success(t('myProfile.saved'));
    setSaving(false);
  };

  // Optional digest withdrawal is a separate, deliberate action. Ordinary profile saves
  // neither create nor overwrite preferences. Existing preferences are not rewritten by this draft.
  const handleDigestOptOut = async () => {
    if (!user || !weeklyDigest || digestReadFailed || digestSaving) return;
    setDigestSaving(true);
    const { error } = await supabase.from('email_preferences').upsert({
      user_id: user.id,
      weekly_digest: false,
      language: i18n.language,
    }, { onConflict: 'user_id' });
    if (error) toast.error(getUserFriendlyError(error));
    else {
      setWeeklyDigest(false);
      toast.success(t('legalCollection.digestOff'));
    }
    setDigestSaving(false);
  };

  if (loading) return (
    <div className="container mx-auto max-w-lg px-4 py-8 space-y-4">
      <Skeleton className="h-8 w-1/3" /><Skeleton className="h-10 w-full" /><Skeleton className="h-20 w-full" />
    </div>
  );

  return (
    <div className="container mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-6 font-display text-2xl font-bold">{t('myProfile.title')}</h1>
      <div className="space-y-4">
        <CollectionPrivacyNotice context="profile" />
        <div><Label>{t('myProfile.displayName')}</Label><Input value={displayName} onChange={e => setDisplayName(e.target.value)} maxLength={100} className="mt-1 bg-secondary border-border" /></div>
        <div><Label>{t('myProfile.bio')}</Label><Textarea value={bio} onChange={e => setBio(e.target.value)} maxLength={500} className="mt-1 bg-secondary border-border" rows={3} /></div>
        <div><Label>{t('myProfile.skills')}</Label><Input value={skills} onChange={e => setSkills(e.target.value)} placeholder={t('myProfile.skillsPlaceholder')} className="mt-1 bg-secondary border-border" /></div>
        <div><Label>{t('myProfile.hours')}</Label><Input type="number" value={hours} onChange={e => setHours(Number(e.target.value))} min={0} max={168} className="mt-1 bg-secondary border-border" /></div>
        <div className="rounded bg-muted p-3 text-sm text-muted-foreground">
          {t('myProfile.trustLevel')}: <span className="text-foreground font-medium">{profile?.trust_level ?? 0}</span> <span className="text-xs">{t('myProfile.trustNote')}</span>
        </div>
        <div className="flex items-center justify-between rounded bg-muted p-3">
          <div>
            <p className="text-sm font-medium">{t('myProfile.weeklyDigest')}</p>
            <p className="text-xs text-muted-foreground">{t('legalCollection.digestPaused')}</p>
            {digestReadFailed && <p className="text-xs text-muted-foreground" role="status">{t('legalCollection.digestUnavailable')}</p>}
          </div>
          <Switch aria-label={t('myProfile.weeklyDigest')} checked={weeklyDigest} disabled={!weeklyDigest || digestReadFailed || digestSaving} onCheckedChange={checked => { if (!checked) void handleDigestOptOut(); }} />
        </div>
        <Button onClick={handleSave} disabled={saving} className="bg-primary text-primary-foreground">
          {saving ? t('myProfile.saving') : t('myProfile.save')}
        </Button>
      </div>
    </div>
  );
}

export default function MyProfile() {
  return <Guard requireAuth><ProfileForm /></Guard>;
}
