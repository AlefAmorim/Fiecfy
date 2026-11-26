import { useEffect, useRef, useState } from 'react';
import imagem from '../../assets/images/defaults/imagem-card-default.png';
import CheckboxCircle from '../CheckboxCircle';
import { FaCheck } from "react-icons/fa6";
import { PiPause, PiPlayFill, PiCaretLineLeftFill, PiCaretLineRightFill, PiPauseFill } from "react-icons/pi";
import { TbPlayerSkipBackFilled, TbPlayerSkipForwardFilled } from "react-icons/tb";
import { FaVolumeHigh, FaVolumeLow, FaVolumeOff, FaVolumeXmark } from "react-icons/fa6";
import styles from "./Player.module.css";
{/* <TbPlayerSkipBackFilled /> */ }

function Player() {
    const [paused, setPaused] = useState(true);
    const [iconVolume, setIconVolume] = useState(null);
    const [volume, setVolume] = useState(50);
    const audioRef = useRef();

    useEffect(() => {
        const changeIconVolume = () => {
            switch (true) {
                case volume === 0:
                    return <FaVolumeXmark size={25} />
                case volume >= 1 && volume < 25:
                    return <FaVolumeOff size={25} />
                case volume >= 25 && volume < 50:
                    return <FaVolumeLow size={25} />
                case volume >= 50 && volume <= 100:
                    return <FaVolumeHigh size={25} />
                default:
                    return <FaVolumeOff size={25} />
            }
        }

        setIconVolume(changeIconVolume());
    }, [volume]);

    return (
        // <div className="w-[95vw] md:relative p-2 rounded-sm absolute -translate-y-10 bg-linear-to-t to-green-800 from-green-900">
        <div className="w-[95vw] md:relative md:w-full h-full p-2 rounded-sm absolute md:translate-y-0 md:rounded-0 md:bg-primary flex justify-between -translate-y-10 bg-linear-to-t to-zinc-800 from-zinc-900">
            <div className="h-full w-max p-2 flex gap-2 items-center">
                <div className='h-10'>
                    <img className='h-full rounded-md' src={imagem} alt="" />
                </div>
                <div className='flex gap-3 items-center'>
                    <div>
                        <h2 className='text-md text-white font-bold'>Título</h2>
                        <p className="text-xs text-zinc-400 font-semibold">Subtitulo</p>
                    </div>
                    <CheckboxCircle className='border-green-500 text-green-500' inputClassname='absolute' icon={<FaCheck size={15} />} />
                </div>
            </div>
            <div className='p-2 flex justify-center flex-col gap-3'>
                <div className='flex gap-2 justify-center'>
                    <button type="button" className='cursor-pointer text-zinc-500 h-max p-1 w-max hover:bg-zinc-400/20 rounded-full'>
                        <PiCaretLineLeftFill size={25} />
                    </button>
                    <button type="button" onClick={() => setPaused(!paused)} className='bg-white p-2 flex justify-center items-center rounded-full cursor-pointer'>
                        {
                            paused
                                ? <PiPlayFill />
                                : <PiPauseFill />
                        }
                    </button>
                    <button type="button" className='cursor-pointer text-zinc-500 h-max p-1 w-max hover:bg-zinc-400/20 rounded-full'>
                        <PiCaretLineRightFill size={25} />
                    </button>
                </div>
                <div className='h-full flex gap-5 flex-col'>
                    <div className='w-100 h-2 bg-white rounded-full'>

                    </div>
                    {/* <audio ref={audioRef} src="https://cdnt-preview.dzcdn.net/api/1/1/6/e/9/0/6e97e32728078e8064f854ccbbb0e11c.mp3?hdnea=exp=1795714267~acl=/api/1/1/6/e/9/0/6e97e32728078e8064f854ccbbb0e11c.mp3*~data=user_id=0,application_id=42~hmac=dfe25a1fb98156c81cd6a528e1b8fd7fe4b83b416fd597c60fd7c0f6b5303321"></audio> */}
                </div>
            </div>
            <div>
                <div className='flex gap-2 items-center h-full'>
                    <button type="button" className='text-zinc-500 h-max p-2 rounded-full w-max hover:bg-zinc-500/20 cursor-pointer'>
                        {/* <FaVolumeXmark size={25} /> */}
                        {
                            iconVolume
                        }
                    </button>
                    <progress className="range w-10 h-3 bg-white" value={volume} max={100}>{volume}</progress>
                    <input type="range" name="volume" value={volume} min={0} max={100} onChange={(e) => setVolume(Number(e.target.value))} className='range text-white accent-amber-700' id="volume" />
                    {volume}
                </div>
            </div>
        </div>
    );
}

export default Player;