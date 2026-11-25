import imagem from '../assets/images/defaults/imagem-card-default.png';
import CheckboxCircle from './CheckboxCircle';
import { FaCheck } from "react-icons/fa6";

function Player(){
    return (
        // <div className="w-[95vw] md:relative p-2 rounded-sm absolute -translate-y-10 bg-linear-to-t to-green-800 from-green-900">
        <div className="w-[95vw] md:relative md:w-full h-full p-2 rounded-sm absolute md:translate-y-0 md:rounded-0 md:bg-primary flex justify-between -translate-y-10 bg-linear-to-t to-zinc-800 from-zinc-900">
            <div className="h-full w-max p-2 flex gap-2 items-center">
                <div className='h-10 '>
                <img className='h-full rounded-md' src={imagem} alt="" />
                </div>
                <div className='flex gap-3 items-center'>
                    <div>
                        <h2>Título</h2>
                        <p>Subtitulo</p>
                    </div>
                    <CheckboxCircle className='border-green-500 text-green-500' inputClassname='absolute' icon={<FaCheck  size={15}/>}/>
                </div>
            </div>
            <div>

            </div>
            <div>   

            </div>
        </div>
    );
}

export default Player;