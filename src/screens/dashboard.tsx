import { useEffect, useState } from "react"
import axios from "axios"

const Dashboard = () => {
    const [search, setSearch] = useState("")
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)

    const handleApiCall = async (search: any) => {
        setLoading(true)
        const resposne = await axios.get(`https://api.github.com/search/repositories?q=${search}`)
        setData(resposne?.data?.items)
        setLoading(false)
    }
    const dataArray = [
        { title: 'full_name', value: 'full_name' },
        { title: 'description', value: 'description' },
        { title: 'watchers', value: 'watchers' },
        { title: 'score', value: 'score' },
        { title: 'forks', value: 'forks' },
    ]

    const dropdownOpt = [
        { label: 'Stars (High to Low)', val: 'high_low' },
        { label: 'Stars (Low to High)', val: 'low_high' },
    ]

    return (
        <>
            <div className="dashboard">
                <h5>Welcome to Open Source Project Search World</h5>

                <div className="header-box">
                    <div>
                        <input
                            type="text"
                            name="search"
                            placeholder="Search here"
                            onChange={(e) => { setSearch(e.target.value) }}
                        />
                        <button onClick={() => handleApiCall(search)}>Search</button>
                    </div>

                    <select>
                        {dropdownOpt?.map((e: any, i: any) => (
                            <option>{e.label}</option>
                        ))}
                    </select>
                </div>

                {loading ?
                    <text>
                        loading....
                    </text>
                    :
                    <table className="bg-[#fff]">
                        <thead>
                            {dataArray?.map((e: any, i: any) => (
                                <th>{e.title}</th>
                            ))}
                        </thead>
                        <tbody>
                            {data?.length > 0 ?
                                data?.map((e: any, i: any) => {
                                    return (
                                        <tr key={i}>
                                            {dataArray?.map((each: any, i: any) => (
                                                <td key={i}>{e[each?.value]}</td>
                                            ))}
                                        </tr>
                                    )
                                }) :
                                <tr>
                                    <td>No repositories found</td>
                                </tr>}
                        </tbody>
                    </table>}
            </div>
        </>
    )
}
export default Dashboard