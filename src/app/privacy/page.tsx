import { LegalLayout } from "@/components/landing/legal-layout"
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED } from "@/lib/site-config"

export const metadata = { title: "Privacy Policy | Kursoha" }

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated={LEGAL_LAST_UPDATED}>
      <p>
        Kursoha helps job seekers build tailored resumes and track their applications. This policy
        explains what personal information we collect, why, and the choices you have. We aim to
        follow the Philippine Data Privacy Act of 2012 (Republic Act No. 10173).
      </p>

      <h2>1. What we collect</h2>
      <ul>
        <li>Account details: your email address, and your name and email if you sign in with Google.</li>
        <li>
          Profile details you enter: full name, phone number, headline, tagline, location, links,
          skills, work experience, education, certifications, expected salary, notice period, target
          market, work setup preference, timezone overlap, and the status of Philippine records such
          as SSS, TIN, PhilHealth and NBI clearance. We ask only for your status, never the ID numbers.
        </li>
        <li>Job descriptions you paste, or that the Chrome extension reads for you.</li>
        <li>The tailored resumes and cover messages created for you, and the applications you log.</li>
        <li>A hashed version of each extension key you create. We cannot read the original key.</li>
        <li>Basic technical logs kept by our hosting provider, such as request time and error details.</li>
      </ul>

      <h2>2. How we use it</h2>
      <ul>
        <li>To create your account and keep you signed in.</li>
        <li>To generate tailored resume bullet points and cover messages.</li>
        <li>To show your resumes and application history, and let you download PDFs.</li>
        <li>To keep the service secure, fix problems and prevent abuse.</li>
      </ul>
      <p>We do not sell your personal information. Kursoha does not use advertising trackers.</p>

      <h2>3. Service providers who handle your data</h2>
      <ul>
        <li>
          <strong>Supabase</strong> stores your account and data and handles sign-in.
        </li>
        <li>
          <strong>Vercel</strong> hosts the website and keeps standard server logs.
        </li>
        <li>
          <strong>Google</strong> provides the optional &quot;Continue with Google&quot; sign-in.
        </li>
        <li>
          <strong>Groq</strong> is our AI provider. When you tailor a resume, we send it your skills,
          work experience (job titles, employers, dates and descriptions), target market and role
          type, work setup, timezone overlap, expected salary and the job description. We do not send
          your name, email address or phone number in that request.
        </li>
      </ul>
      <p>
        These providers may process data on servers outside the Philippines. We share only what is
        needed to run the service.
      </p>

      <h2>4. The Chrome extension</h2>
      <p>
        The extension reads the job title, company, location and description of the Indeed PH page
        you are viewing only when you click its icon. It sends that information, together with your
        extension key, to Kursoha so we can tailor your resume. The key is stored in your browser.
        You can revoke a key at any time from your dashboard, and the extension stops working with it.
      </p>

      <h2>5. Keeping your data safe</h2>
      <p>
        Your data is stored in a database with row-level security, so each account can only read its
        own records. Extension keys are stored only as hashes. No online service is perfectly secure,
        so please use a strong password and do not share your extension keys.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep your information while your account is active. If you ask us to delete your account,
        we delete your profile, resumes, applications and extension keys.
      </p>

      <h2>7. Your rights</h2>
      <p>
        Under the Data Privacy Act you may ask to access, correct, block or delete your personal
        information, withdraw your consent, and object to processing. You may also complain to the
        National Privacy Commission of the Philippines. To use any of these rights, email us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>8. Children</h2>
      <p>Kursoha is not intended for anyone under 18, and we do not knowingly collect their information.</p>

      <h2>9. Changes to this policy</h2>
      <p>
        We may update this policy as Kursoha changes. We will update the date at the top of this
        page when we do.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions or requests: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalLayout>
  )
}