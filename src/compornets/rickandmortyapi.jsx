const Api = (Api) => {


    return (
        <>
            <div className="Api w-50 flex border over-hidden">
                <div className="card">
                    <img style={{ width: '100%' }} src={Api.image} alt="" />
                </div>
                <div className="details font-white flex justify-between">
                    <div className="section">
                        <h2 className="mb-4">{Api.name}</h2>
                        <ul style={{paddingLeft:'17px'}}><li className={Api.livestatus}>{Api.status}</li></ul>
                    </div>
                    <div className="section">
                        <h4 className="font-brown mb-4">Last known location:</h4>
                        <p className="font-18">{Api.lastlocation}</p>
                    </div>
                    <div className="section">
                        <h4 className="font-brown mb-4">First seen in:</h4>
                        <p className="font-18">{Api.firstlocation}</p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Api