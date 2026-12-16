import ReactMarkdown from 'react-markdown';

const components = {
  // Los enlaces externos se abren en otra pestaña.
  a({ node, href, children }) {
    const external = /^https?:\/\//.test(href || '');
    return (
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  },
};

export default function Markdown({ children, className = 'prose' }) {
  return (
    <div className={className}>
      <ReactMarkdown components={components}>{children}</ReactMarkdown>
    </div>
  );
}
