import DemoForm from '@/components/DemoForm';
import PageShell from '@/components/PageShell';

export const metadata = { title: 'My account' };

export default function Account() {
  return (
    <PageShell title="My account" wide>
      <div className="woocommerce woocommerce-account">
        <div className="u-columns col2-set">
          <div>
            <h2>Login</h2>
            <DemoForm className="woocommerce-form-login" message="Demo only: login is switched off.">
              <p className="form-row"><label htmlFor="username">Username or email address <span className="required">*</span></label><input id="username" type="text" autoComplete="username" required /></p>
              <p className="form-row"><label htmlFor="password">Password <span className="required">*</span></label><input id="password" type="password" autoComplete="current-password" required /></p>
              <p className="form-row"><label><input type="checkbox" /> Remember me</label></p>
              <button type="submit" className="button">Log in</button>
              <p className="mt-4 text-sm"><a className="link-underline" href="#">Lost your password?</a></p>
            </DemoForm>
          </div>
          <div>
            <h2>Register</h2>
            <DemoForm className="woocommerce-form-login" message="Demo only: sign up is switched off.">
              <p className="form-row"><label htmlFor="reg_email">Email address <span className="required">*</span></label><input id="reg_email" type="email" autoComplete="email" required /></p>
              <p className="mb-4 text-sm text-muted">A link to set a new password will be sent to your email address.</p>
              <button type="submit" className="button">Register</button>
            </DemoForm>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
