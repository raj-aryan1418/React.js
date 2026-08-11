import { useState } from "react"

export function EmiCalculator(){
            const[loanAmount ,setLoanAmount] =useState(20000);
            const[years , setYears] =useState (1);
            const[rate , setRate ] = useState(9.99);
            const[emi ,setEmi]  = useState(0)

            function CalculateEMI() {
    let P = parseFloat(loanAmount);
    let R = parseFloat(rate) / 12 / 100;
    let N = parseInt(years) *12;

    let EMI = (P * R * Math.pow(1 + R, N)) /
              (Math.pow(1 + R, N) - 1);

    setEmi(EMI);


}
            function AmountPayable(){
              
            }
            function InterestAmount(){
                
            }
            function PrincipleAmount(e){
                  setLoanAmount(e.target.value)
                CalculateEMI();


            }

            function hadleAmountChange(e){
                setLoanAmount(e.target.value)
                CalculateEMI();

            }
            function handleYearChange(e){
                setYears(e.target.value)
                CalculateEMI();

            }
            function handleRateChange(e){
                setRate(e.target.value)
                CalculateEMI();



            }




    return(

        <div className="row container-fluid">
            <h1 className="text-center mt-5 fw-bold">Personal Loan EMI Calculator </h1>
            <div className="text-center text-secondary fs-5"> Take out the Guess Work from Financial Planning. Calculate Your EMIs now! </div>
            <div className="col-1">
            </div>
            <div className="col-6 p-4 card mt-5 bg-primary-subtle " >
                <div className="d-flex justify-content-between">
                    <div className="fs-5 fw-bold text-primary">Loan Amount</div>
                    <div className="position-relative"> <span style={{left:'10px'}}  className="position-absolute fs-5 fw-bold">&#8377;</span><input type="number" className="form-control " value={loanAmount} onChange={hadleAmountChange} style={{paddingLeft:'25px'}}  /></div>
                </div>
                <div> <input onChange={hadleAmountChange} type="range" className="form-control mt-4" min={20000} step={100000} value={loanAmount} max={20000000}  /> </div>

                <div className="d-flex justify-content-between mt-4">
                    <div className="fs-5 fw-bold text-primary">Loan Tenure </div>
                    <div className="position-relative" > <span style={{left:'10px'}}  className="position-absolute fs-5 fw-bold">Years :</span> <input type="number" style={{paddingLeft:'70px'}} className="form-control" value={years} onChange={handleYearChange} />
                    
                    </div>
                </div>
                <div> <input onChange={handleYearChange} type="range" className="form-control mt-4" min={1} value={years}  max={7} ste /> </div>

                <div className="d-flex justify-content-between mt-4">
                    <div className="fs-5 fw-bold text-primary">Loan Intrest Rate</div>
                    <div className="position-relative"> <span style={{left:'10px'}}  className="position-absolute fs-5 fw-bold">% :</span>  <input type="number" style={{paddingLeft:'40px'}} className="form-control" value={rate} onChange={handleRateChange} /></div>
                </div>
                <div> <input onChange={handleRateChange} type="range" className="form-control mt-4" min={9.99} value={rate} step={0.01} max={25} /> </div>

            </div>
            <div className="col-4 p-4 card mt-5 bg-primary-subtle ms-3 ">
                <div className="card bg-secondary-subtle text-center fs-5 fw-bold text-primary ">
                    <span className="p-3">Your Monthly EMI Will be</span>

                    <div className="fs-1 fw-bold text-primary " onChange={CalculateEMI}>{emi.toLocaleString('en-IN',{style:'currency', currency:'INR', minimumFractionDigits:0, maximumFractionDigits:0})}</div> 
                </div>

                    <div className="d-flex justify-content-between mt-4 px-2 fs-5">
                        <div className="text-secondary"> Amount Payable </div>
                        <div onChange={AmountPayable}>&#8377;  </div>
                    </div>

                    <div className="d-flex justify-content-between mt-3 px-2 fs-5">
                        <div className="text-secondary"> Interest Amount </div>
                        <div onChange={InterestAmount}>&#8377;  </div>
                    </div>

                    <div className="d-flex justify-content-between mt-3 px-2 fs-5">
                        <div className="text-secondary"> Principle Amount </div>
                        <div onChange={PrincipleAmount}>&#8377;  </div>
                    </div>
                    
                    <button className="btn btn-outline-primary mt-4"> Apply Here </button>
                   

            </div>
            <div className="col-1"></div>
            
        </div>
    )
}