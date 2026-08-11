import Link from "next/link";

export default function NotfoundPage() {
    return (
        <div className="min-h-screen bg-white text-black flex flex-col justify-center px-6 py-12 md:px-12">
            <div className="w-full max-w-md mx-auto text-center space-y-8">
                <div className="border-b border-black pb-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">
                        Error Code 404
                    </p>
                    <h1 className="text-4xl font-extrabold tracking-tighter uppercase sm:text-5xl">
                        Page Not Found
                    </h1>
                </div>

                <div className="space-y-2">
                    <p className="text-sm font-medium tracking-tight text-neutral-600 uppercase">
                        The requested authentication route does not exist.
                    </p>
                    <p className="text-xs tracking-wide text-neutral-400 max-w-xs mx-auto">
                        Please verify the URL interface endpoint or return to the main index directory.
                    </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/auth?mode=login"
                        className="bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-widest px-8 py-4 transition-colors duration-200 rounded-none text-center"
                    >
                        Go to Login
                    </Link>
                    <Link
                        href="/"
                        className="bg-white text-black border border-neutral-300 hover:border-black text-xs font-semibold uppercase tracking-widest px-8 py-4 transition-colors duration-200 rounded-none text-center"
                    >
                        Return Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
