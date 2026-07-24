import { Container } from "@/components/shared/container";

export function Footer() {
    return (
        <footer className="border-t border-white/10 py-8">
            <Container className="flex flex-col gap-2 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
                <p>© {new Date().getFullYear()}Deayus Engineering.</p>
                <p>Software Engineering & System Architecture.</p>
            </Container>
        </footer>
    );
}