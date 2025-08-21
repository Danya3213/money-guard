import cl from './Sidebar.module.scss';
import home from '../../assets/svgs/home.svg';
import timeline from '../../assets/svgs/timeline.svg';

export const Sidebar = () => {

    return (
        <aside className={cl.aside}>
            <div className={cl.inner}>
                <div className={cl.buttonContainer}>
                    <button className={cl.buttonActive}><img className={cl.svgActive} src={home} alt="" width={24}/>Home</button>
                    <button className={cl.button}><img className={cl.svg} src={timeline} alt="" width={24}/>Statistics</button>
                </div>
                <div className={cl.rowColored}>
                    <h5 className={cl.balanceText}>Your balance</h5>
                    <h3 className={cl.balance}><span>₴</span> 24 000.00</h3>
                </div>
                <div className={cl.row}>
                    <div>
                        <h3>Currency</h3>
                        <div>
                            <h4>USD</h4>
                            <h4>EUR</h4>
                        </div>
                    </div>
                    <div>
                        <h3>Purchase</h3>
                        <div>
                            <h4>27.55</h4>
                            <h4>30.00</h4>
                        </div>
                    </div>
                    <div>
                        <h3>Sale</h3>
                        <div>
                            <h4>27.65</h4>
                            <h4>30.10</h4>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};