import Image from "next/image"
import logo from '../../../public/logo-light-theme.svg'
import Link from "next/link"


function SignUp() {
  return (
    <main className="bg-neutral-l-100 flex px-4 items-center justify-center min-h-screen font-manrope">
        <section className="shadow-sign-in-form rounded-2xl px-5 py-8 bg-neutral-l-50 w-full flex flex-col gap-8 max-w-[448px] md:px-8 md:py-10">
            <Image src={logo} alt="" width={100} height={32} className="h-8 w-[214px]"/>
            <header className="flex flex-col gap-1.5">
                <h1 className="text-preset1 font-bold text-neutral-l-900">Create your account</h1>
                <p className="text-preset4 font-medium text0neutral-l-800">Join us and start saving your favorite links — organized, searchable, and always within reach.</p>
            </header>
            <form action="" className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="" className="text-neutral-l-900 text-preset4 font-bold">Full name *</label>
                    <input type="text" name="" id=""  className="border border-neutral-l-500 rounded-xl px-3 py-3 h-11 outline-none text-neutral-l-800 font-medium text-preset4 inset-shadow-input"/>
                </div>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="" className="text-neutral-l-900 text-preset4 font-bold">Email Address *</label>
                    <input type="email" name="" id=""  className="border border-neutral-l-500 rounded-xl px-3 py-3 h-11 outline-none text-neutral-l-800 font-medium text-preset4 inset-shadow-input"/>
                </div>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="" className="text-neutral-l-900 text-preset4 font-bold">Password *</label>
                    <input type="password" name="" id=""  className="border border-neutral-l-500 rounded-xl px-3 py-3 h-11 outline-none text-neutral-l-800 font-medium text-preset4 inset-shadow-input"/>
                </div>
                <button className="text-preset3 text-neutral-l-50 font-bold bg-teal700 rounded-xl h-11.5 ">Create account</button>

            </form>
            <footer className="flex justify-center">
                <p className="flex items-center gap-1.5 text-preset4 font-medium text-neutral-l-800">Already have an account?<Link href={''} className="font-bold text-neutral-l-900">Log in</Link></p>
            </footer>
        </section>
    </main>
  )
}

export default SignUp