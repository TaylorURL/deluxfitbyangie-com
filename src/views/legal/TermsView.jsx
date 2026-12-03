import LegalPage from '../../components/legal/LegalPage'

/** The terms of service route. `LegalPage` renders whichever document it is given. */
export default function TermsView() {
  return <LegalPage document="terms" />
}
