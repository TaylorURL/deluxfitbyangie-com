import LegalPage from '../../components/legal/LegalPage'

/** The privacy policy route. `LegalPage` renders whichever document it is given. */
export default function PrivacyView() {
  return <LegalPage document="privacy" />
}
