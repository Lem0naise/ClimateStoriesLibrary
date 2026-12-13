export default function LinkedText({ text }: { text: string }) {
  return text.split(/(\b(?:https?:\/\/|www\.)[^\s<]+)/gi).map((part, index) => {
    if (index % 2 === 0) return part
    const href = /^www\./i.test(part) ? 'https://' + part : part
    return <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="underline font-bold">{part}</a>
  })
}
