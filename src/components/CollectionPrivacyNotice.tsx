import { useTranslation } from 'react-i18next';

type CollectionContext = 'account' | 'project' | 'profile' | 'openCall' | 'application' | 'checkin' | 'report';

export default function CollectionPrivacyNotice({ context }: { context: CollectionContext }) {
  const { t } = useTranslation();
  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      {t(`legalCollection.${context}`)}{' '}
      <a href="/yasal/2027.html#aydinlatma" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="underline underline-offset-4">
        {t('legalCollection.link')}
      </a>
    </p>
  );
}
