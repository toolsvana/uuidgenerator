import type { Metadata } from 'next';
import UuidGeneratorTool from './components/UuidGeneratorTool';

export const metadata: Metadata = {
  title: 'UUID Generator — Generate RFC 4122 UUIDs Online',
  description: 'Generate RFC 4122 compliant UUIDs (v4) instantly. Create unique identifiers for databases, APIs, and applications.',
  keywords: 'uuid generator, guid generator, unique id, uuid v4, identifier generator',
};

const featurePillars = [
  { title: 'RFC 4122 compliant', description: 'Generate standard UUID v4 identifiers following RFC 4122 specifications.' },
  { title: 'Bulk generation', description: 'Create multiple UUIDs at once for batch operations and testing.' },
  { title: 'Privacy-first', description: 'All generation happens in your browser. No data sent to servers.' },
];

const seoContent = [
  {
    title: 'What are UUIDs',
    body: [
      'UUID (Universally Unique Identifier) is a 128-bit number used to identify information in computer systems. UUIDs are designed to be unique across space and time without requiring a central registration authority. The standard UUID format uses 32 hexadecimal digits displayed in five groups separated by hyphens.',
      'UUID version 4 uses random numbers for generation. Unlike other UUID versions that incorporate timestamps or MAC addresses, v4 UUIDs rely entirely on random or pseudo-random numbers. This makes them ideal for privacy-sensitive applications where hardware information should not be exposed.',
      'The probability of UUID collision is extremely low. With 2^122 possible v4 UUIDs, the chance of generating duplicate identifiers is negligible for practical purposes. This makes UUIDs reliable for distributed systems where coordination between nodes is difficult or impossible.',
      'UUIDs serve as primary keys in databases. Many modern databases support UUID columns for primary keys. Unlike auto-incrementing integers, UUIDs allow distributed data generation without coordination. Multiple systems can generate records simultaneously without key conflicts.',
      'APIs use UUIDs for resource identification. RESTful APIs often use UUIDs in URLs to identify resources. UUIDs prevent enumeration attacks where attackers guess sequential IDs. They also avoid exposing information about record creation order or total record count.',
    ],
  },
  {
    title: 'UUID format and structure',
    body: [
      'Standard UUID format follows the pattern xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx. The "4" indicates UUID version 4. The "y" position uses specific bits to indicate the variant. All other positions contain random hexadecimal digits (0-9, a-f).',
      'UUIDs contain 36 characters including hyphens. The five groups contain 8, 4, 4, 4, and 12 hexadecimal digits respectively. Some systems store UUIDs without hyphens as 32-character strings. Both formats represent the same 128-bit value.',
      'Version and variant bits ensure UUID validity. The version field (4 bits) identifies the UUID generation algorithm. The variant field (2-3 bits) indicates the UUID layout. These reserved bits reduce randomness slightly but ensure standard compliance.',
      'Case sensitivity varies by implementation. The UUID specification allows both uppercase and lowercase hexadecimal digits. Most systems treat UUIDs as case-insensitive. However, best practice uses lowercase for consistency and compatibility.',
      'Binary representation uses 16 bytes. While displayed as 36 characters, UUIDs store as 128 bits (16 bytes) in databases and memory. This compact storage makes UUIDs efficient despite their lengthy string representation.',
    ],
  },
  {
    title: 'Common UUID use cases',
    body: [
      'Database primary keys benefit from UUID generation. Using a [UUID Generator] creates unique identifiers without database coordination. This enables offline record creation and distributed database architectures. UUIDs prevent primary key conflicts during database merges.',
      'Session identifiers use UUIDs for security. Web applications generate UUID session tokens that are impossible to guess. Unlike sequential session IDs, UUIDs prevent session hijacking through ID prediction. This improves application security significantly.',
      'File naming uses UUIDs to prevent conflicts. Cloud storage systems often use UUIDs for uploaded file names. This prevents filename collisions when multiple users upload files with the same name. UUIDs also obscure original filenames for privacy.',
      'Message queuing systems use UUIDs for message IDs. Distributed message queues assign UUID identifiers to messages. This enables message tracking across multiple queue servers without coordination. UUIDs simplify message deduplication and tracking.',
      'Microservices use UUIDs for request tracing. Distributed tracing systems assign UUID trace IDs to requests. These IDs follow requests across multiple services, enabling end-to-end request tracking. UUIDs make correlation of logs and metrics possible.',
    ],
  },
  {
    title: 'Best practices for UUID usage',
    body: [
      'Use UUIDs for distributed systems. When multiple systems generate records independently, UUIDs prevent ID conflicts. Sequential IDs require coordination that may not be feasible in distributed architectures. UUIDs enable truly independent operation.',
      'Consider database indexing implications. UUID primary keys can impact database performance. Random UUIDs cause index fragmentation in some databases. Consider UUID v1 or ordered UUIDs for better database performance in write-heavy applications.',
      'Store UUIDs efficiently in databases. Use native UUID columns when available. Binary storage (16 bytes) is more efficient than string storage (36 bytes). Proper storage reduces database size and improves query performance.',
      'Validate UUID format in applications. Check that received UUIDs match the expected format. Validation prevents injection attacks and data corruption. Regular expressions or UUID libraries simplify validation.',
      'Document UUID usage in APIs. Specify UUID format requirements in API documentation. Clarify whether hyphens are required and case sensitivity. Clear documentation prevents integration issues and support requests.',
    ],
  },
];

const faqs = [
  { question: 'What is the difference between UUID and GUID?', answer: 'GUID (Globally Unique Identifier) is Microsoft\'s term for UUID. They are the same thing - 128-bit unique identifiers following the same RFC 4122 standard.' },
  { question: 'Are UUIDs truly unique?', answer: 'While not mathematically guaranteed, the probability of collision is so low (1 in 2^122) that UUIDs are considered unique for all practical purposes.' },
  { question: 'Can I use UUIDs as database primary keys?', answer: 'Yes. Many databases support UUID primary keys. However, consider performance implications - random UUIDs can cause index fragmentation in some databases.' },
  { question: 'How secure are UUID v4 identifiers?', answer: 'UUID v4 uses random generation, making them unpredictable. However, they are not cryptographically secure tokens. Use proper authentication tokens for security-critical applications.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">UUID Generator</a>
            <p className="text-sm text-slate-400">Generate unique identifiers</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <UuidGeneratorTool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[UUID Generator\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[UUID Generator]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/uuid-generator" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">UUID Generator</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
