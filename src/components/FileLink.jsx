// 주소가 아직 없으면 눌리지 않는 버튼으로 둡니다.
export default function FileLink({ href, className, children, ...rest }) {
  if (!href) {
    return (
      <span className={className} aria-disabled="true" role="link" {...rest}>
        {children}
      </span>
    )
  }
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  )
}
