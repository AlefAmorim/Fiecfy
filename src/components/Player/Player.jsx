import { useEffect, useRef, useState } from 'react';
import imagem from '../../assets/images/defaults/imagem-card-default.png';
import CheckboxCircle from '../CheckboxCircle';
import { FaCheck, FaPlus } from "react-icons/fa6";
import { PiPause, PiPlayFill, PiCaretLineLeftFill, PiCaretLineRightFill, PiPauseFill } from "react-icons/pi";
import { FaVolumeHigh, FaVolumeLow, FaVolumeOff, FaVolumeXmark } from "react-icons/fa6";
import styles from "./Player.module.css";

const checkedStyle = `
has-checked:after:hidden
has-checked:bg-green-500
has-checked:border-green-500
has-checked:text-zinc-900
trasition-colors
`

function Player() {
    const [paused, setPaused] = useState(true);
    const [saved, setSaved] = useState(false);
    const [durationTotal, setDurationTotal] = useState(`00:00`);
    const [currentDuration, setCurrentDuration] = useState(`00:00`);
    const [iconVolume, setIconVolume] = useState(null);
    const [volume, setVolume] = useState(50);
    const audioRef = useRef();

    const formatDuration = (durationSeconds) => {
        const min = Math.floor(durationSeconds / 60).toString().padStart(2, "0");
        const seg = Math.floor(durationSeconds % 60).toString().padStart(2, "0");
        const formatted = `${min}:${seg}`;
        return formatted;
    }

    const handleDurationChoose = (e) => {
        const { value } = e.target;
        audioRef.current.currentTime = value;

    }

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

        const { current: element } = audioRef;
        if (element) {
            element.volume = volume / 100;
        }

        setIconVolume(changeIconVolume());
    }, [volume]);

    useEffect(() => {
        const { current: element } = audioRef;
        element.addEventListener("durationchange", () => {
            const { duration } = element;
            setDurationTotal(formatDuration(duration));
        })
        element.addEventListener("timeupdate", () => {
            const { currentTime } = element;
            setCurrentDuration(formatDuration(currentTime));
        });
    }, []);


    const playPause = () => {
        const { current: element } = audioRef;
        element.paused ? element.play() : element.pause();
        setPaused(!paused);
    };

    const checkHandler = (e) => {
        const { checked } = e.target;
        setSaved(checked)
    }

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
                    <CheckboxCircle checkedClassName={checkedStyle} checked={saved} checkHandler={checkHandler} className='border-white text-white' inputClassname='absolute' icon={
                        saved
                            ? <FaCheck size={15} className='pointer-events-none' />
                            : <FaPlus size={15} className='pointer-events-none' />
                    } />
                </div>
            </div>
            <div className='p-2 flex justify-center flex-col gap-3'>
                <div className='flex gap-2 justify-center'>
                    <button type="button" title='back' className='cursor-pointer text-zinc-500 h-max p-1 w-max hover:bg-zinc-400/20 rounded-full'>
                        <PiCaretLineLeftFill size={25} />
                    </button>
                    <button type="button" onClick={playPause} className='bg-white p-2 flex justify-center items-center rounded-full cursor-pointer'>
                        {
                            paused
                                ? <PiPlayFill />
                                : <PiPauseFill />
                        }
                    </button>
                    <button type="button" title='advance' className='cursor-pointer text-zinc-500 h-max p-1 w-max hover:bg-zinc-400/20 rounded-full'>
                        <PiCaretLineRightFill size={25} />
                    </button>
                </div>
                <div className='h-full flex gap-5 flex-col'>
                    <div className='w-full h-1.5 rounded-full flex items-center gap-2'>
                        <span className='text-white text-sm font-semibold'>{currentDuration}</span>
                        <input type="range" name="duration" min={0} onChange={handleDurationChoose} value={audioRef.current?.currentTime} max={audioRef.current?.duration} id="duration" className={`${styles.range} w-full h-full! cursor-pointer`} />
                        <span className='text-white text-sm font-semibold'>{durationTotal}</span>
                    </div>
                    <audio ref={audioRef} src="https://cdnt-preview.dzcdn.net/api/1/1/7/c/1/0/7c1d95d2fe6ad479f66d912db049df50.mp3?hdnea=exp=1795820649~acl=/api/1/1/7/c/1/0/7c1d95d2fe6ad479f66d912db049df50.mp3*~data=user_id=0,application_id=42~hmac=d8545b25136ec5f134d840761e55e5989056b04e3dd4a3984c3b7a622fce8485"></audio>
                </div>
            </div>
            <div>
                <div className='flex gap-2 items-center h-full'>
                    <button type="button" className='text-zinc-500 h-max p-2 rounded-full w-max hover:bg-zinc-500/20 cursor-pointer' >
                        {
                            iconVolume
                        }
                    </button>
                    <input type="range" name="volume" value={volume} min={0} max={100} onChange={(e) => setVolume(Number(e.target.value))} className={`${styles.range} text-white accent-amber-700`} id="volume" step={5} />
                    <span className='text-white text-sm font-semibold'>{volume}</span>
                </div>
            </div>
        </div>
    );
}

export default Player;