import { PhoneIcon } from 'lucide-react';
import { Button } from '../ui/Button';

export default function Contact() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
          Let&apos;s build something great together
        </h2>
        <p className="text-white/80 mb-8 text-lg">
          Have a project idea or a role you think I&apos;d be a good fit for?
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant="outline"
            size="lg"
            to="contact"
            className="bg-white border-white text-primary hover:bg-white/90 dark:hover:bg-white/90"
          >
            Contact Me
          </Button>
          <a
            href={`https://wa.me/+201141316313`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm"
          >
            <PhoneIcon size={16} />
            +201141316313
          </a>
        </div>
      </div>
    </section>
  );
}
