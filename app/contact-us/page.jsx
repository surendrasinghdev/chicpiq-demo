import DemoForm from '@/components/DemoForm';
import Icon from '@/components/Icon';
import PageShell from '@/components/PageShell';
import { EMAIL, waUrl } from '@/lib/store';

export const metadata = { title: 'Contact us' };

export default function Contact() {
  return (
    <PageShell title="Contact us" wide>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-lg">Have a question or comment?</p>
          <p className="mt-3 text-muted">Use the form to send us a message or contact us by mail at <a className="link-underline text-paper" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-red" href={waUrl('Hi ChicPiq!')} target="_blank" rel="noopener"><Icon name="whatsapp" className="size-4" />Chat on WhatsApp</a>
            <a className="btn btn-ghost" href={`mailto:${EMAIL}`}><Icon name="mail" className="size-4" />Email us</a>
          </div>
        </div>
        <DemoForm message="Demo only: the message was not sent.">
          <p className="form-row"><label htmlFor="c_name">Name</label><input id="c_name" type="text" required /></p>
          <p className="form-row"><label htmlFor="c_email">Email</label><input id="c_email" type="email" required /></p>
          <p className="form-row"><label htmlFor="c_msg">Message</label><textarea id="c_msg" rows="5" required /></p>
          <button type="submit" className="button">Send message</button>
        </DemoForm>
      </div>
    </PageShell>
  );
}
