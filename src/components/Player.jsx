import imagem from '../assets/images/defaults/imagem-card-default.png';

function Player(){
    return (
        // <div className="w-[95vw] md:relative p-2 rounded-sm absolute -translate-y-10 bg-linear-to-t to-green-800 from-green-900">
        <div className="w-[95vw] md:relative md:w-full p-2 rounded-sm absolute md:translate-y-0 md:rounded-0 md:bg-primary -translate-y-10 bg-linear-to-t to-zinc-800 from-zinc-900">
            <div>
                <img className='h-20 rounded-md' src={imagem} alt="" />
                <h2></h2>
            </div>
            <div>

            </div>
            <div>   

            </div>
        </div>
    );
}

export default Player;