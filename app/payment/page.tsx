import PaymentInformationPage from '@/app/payment-information/page';
import { SITE } from '@/src/config/site';

export const metadata = {
  title: `Payment Information | ${SITE.name}`,
  description: 'Accepted payment methods and secure invoicing details.',
};

export default function PaymentRedirectPage() {
  return <PaymentInformationPage />;
}
