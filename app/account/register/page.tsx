export default function RegisterPage() {
  return (
    <form className="max-w-md space-y-3" action="/api/register" method="post">
      <h1 className="text-3xl text-gold">Register</h1>
      <input className="w-full rounded bg-charcoal p-2" name="name" placeholder="Full Name" />
      <input className="w-full rounded bg-charcoal p-2" name="email" placeholder="Email" />
      <input className="w-full rounded bg-charcoal p-2" name="password" placeholder="Password" type="password" />
      <button className="rounded bg-gold px-4 py-2 text-black">Create account</button>
    </form>
  );
}
