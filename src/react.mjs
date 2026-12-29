export const component = (name, svg) => {
  const title = name.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
  const safe = `${/^\d/.test(title) ? 'Icon' : ''}${title}Icon`;
  const markup = JSON.stringify(svg.trim().replace('width="64" height="64"', 'width="100%" height="100%" style="display:block"'));
  const shared = / id="/.test(svg);
  return [`${safe}.jsx`, `${shared ? "import { useId } from 'react';\n\n" : ''}const markup = ${markup};

export function ${safe}(props) {
  const { size = 24, label, className = '', style, ...others } = props;
  const spoken = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
${shared ? "  const own = useId().replace(/[^\\w-]/g, '');\n  const html = markup.replace(/(id=\"|url\\(#)/g, (start) => start + own);\n" : '  const html = markup;\n'}
  return (
    <span
      {...others}
      {...spoken}
      className={className}
      style={{ display: 'inline-block', width: size, height: size, ...style }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
`];
};
