import './Mobile.css'

function Mobile(data) {
    return (
        <>
            <div id="main">
                <div id="child1">
                    <img src ={data.image}/>
                </div>

                <div id="child2">
                    <h2>{data.name}</h2>

                    <ul>
                        <li>{data.f1}</li>
                        <li>{data.f2}</li>
                        <li>{data.f3}</li>
                        <li>{data.f4}</li>
                        <li>{data.f5}</li>
                    </ul>
                </div>

                <div id="child3">
                    <h1>{data.price}</h1>
                    <strike>{data.old}</strike>
                </div>
            </div>
        </>
    )
}


export default Mobile