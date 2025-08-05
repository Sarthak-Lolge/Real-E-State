function Title({text1,text2,text3}){
  return(
    <div className="text-center">
        <p className="fs-1" >
          <b>{text1}</b> <span style={{textDecoration:"underline"}}>{text2}</span>
        </p>
        <p className="px-5">{text3}</p>
      </div>
  )
}

export default Title