import { IoClose } from "react-icons/io5";
import Button from "../Button";
import InputLabel from "../InputLabel";
import ModalBase from "./ModalBase";
import CheckboxCircle from '../CheckboxCircle';

const fields_playlist = [
  {field:"name", placeholder: "Playlist Name", label: "Playlist Name", type:"text", required:true},
  {field:"picture_url", placeholder: "Playlist cover", label: "Playlist cover", type:"file", required:true, className:"cursor-pointer!"},
]

function ModalCreatePlaylist({open, loading, createHandler, changeHandler, closeHandler}){
  return (
    <ModalBase open={open} closeHandler={closeHandler} bgOverlay={true}>
      <div className="w-100 h-max p-5 shadow-[0_0_20px_#242424] rounded-4xl bg-primary text-zinc-100"
      onClick={(e) => e.stopPropagation()}>
        <header className="w-full flex justify-between">
          <h4 className="text-2xl font-semibold ">Create Playlist</h4>
          <Button title="close modal create playlist" className="w-10! h-10! flex hover:scale-100! text-zinc-400 hover:text-zinc-100" id="close" name="close" icon={<IoClose size={20}/>} clickHandler={closeHandler}/>
        </header>
        <form onSubmit={createHandler} className="flex flex-col gap-3">
          {
            fields_playlist.map(field => (
              <InputLabel id={field.field} type={field.type} label={field.label} placeholder={field.placeholder} name={field.field} required={field.required} changeHandler={changeHandler} className={`border-2 border-zinc-400 ${field.className}`}/>
            ))
          }

          <CheckboxCircle label="Public" checkedClassName="after:bg-white!" checkHandler={changeHandler} id="public" name="public" title="Checkbox playlist public" />

          <div className="flex gap-3 justify-center">
            <Button label="Cancel" className="border-red-600 border-2 text-red-600 hover:bg-red-600 hover:text-zinc-100 transition-colors" type="button" disabled={loading} loading={loading} clickHandler={closeHandler}/>
            <Button label="Create" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-zinc-100 border-2" disabled={loading} loading={loading}/>
          </div>
        </form>
      </div>
    </ModalBase>
  )
}

export default ModalCreatePlaylist;