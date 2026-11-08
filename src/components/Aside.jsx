
function Aside({children, className}) {
  return (
    <aside className={`lg:flex flex-col hidden bg-primary overflow-hidden group text-white rounded-md transition-all ${className}`}>
      {children}
    </aside>
  )
}


export default Aside;