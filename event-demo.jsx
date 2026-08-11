export function EventDemo(){ 




    function InsertClick(){
        alert("INserted")
    }
    return(
        <div className="container-fluid">
            <h2>Events</h2>
            <button className="btn btn-primary" id="btnInsert" value="Insert" onClick={InsertClick}> Insert </button>

        </div>
    )
}