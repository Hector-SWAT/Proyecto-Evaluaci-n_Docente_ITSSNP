export default function ProgressBar({actual,total}){

  const porcentaje = (actual/total)*100

  return(

    <div className="w-full bg-gray-200 h-4 rounded">

      <div
        className="bg-primary h-4 rounded"
        style={{width:`${porcentaje}%`}}
      />

    </div>

  )

}