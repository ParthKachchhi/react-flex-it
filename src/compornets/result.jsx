const Result = (result) => {

    const a = parseInt(result.gujarati)
    const b = parseInt(result.hindi)
    const c = parseInt(result.english)
    const d = parseInt(result.maths)
    const e = parseInt(result.science)
    const Total = a + b + c + d + e
    const percentage = (Total / 5)

    if (a > b && a > c && a > d && a > e) {
        var max = 'gujarati'
    } else if (b > c && b > d && b > e) {
        var max = 'hindi'
    } else if (c > d && c > e) {
        var max = 'english'
    } else if (d > e) {
        var max = 'maths'
    } else {
        var max = 'science'
    }

    if (a < b && a < c && a < d && a < e) {
        var min = 'gujarati'
        var minn = a
    } else if (b < c && b < d && b < e) {
        var min = 'hindi'
        var minn = b
    } else if (c < d && c < e) {
        var min = 'english'
        var minn = c
    } else if (d < e) { 
        var min = 'maths'
        var minn = d
    } else {
        var min = 'science'
        var minn = e
    }
    
    if (percentage >= 90) {
        var Grade = 'a'
    } else if (percentage >= 80) {
        var Grade = 'b'
    } else if (percentage >= 70) {
        var Grade = 'c'
    } else if (percentage >= 60) {
        var Grade = 'd'
    } else if (percentage >= 50) {
        var Grade = 'e'
    } else if (percentage >= 40) {
        var Grade = 'f'
    } else if (percentage >= 33) {
        var Grade = 'g'
    }
    else {
        var Grade = '---'
    }

    if (minn >= 33) {
        var pf = 'pass'
    } else {
        var pf = 'Fail'
    }

    return (
        <>
            <tr>
                <td>{result.name}</td>
                <td>{result.gujarati}</td>
                <td>{result.hindi}</td>
                <td>{result.english}</td>
                <td>{result.maths}</td>
                <td>{result.science}</td>
                <td>{Total}</td>
                <td>{percentage}</td>
                <td>{max}</td>
                <td>{min}</td>
                <td>{Grade}</td>
                <td>{pf}</td>
            </tr>
        </>
    )
}
export default Result