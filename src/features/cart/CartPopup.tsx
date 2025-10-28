const Table = () => {
    return (
        <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                Apple MacBook Pro 17"
            </th>
            <td className="px-6 py-4">
                Silver
            </td>
            <td className="px-6 py-4">
                Laptop
            </td>
            <td className="px-6 py-4">
                $2999
            </td>
            <td className="px-6 py-4">
                <a href="#" className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</a>
            </td>
        </tr>
    )
}

const CartPopup = () => {
    return (

        <div className='w-full fixed top-0 left-0 backdrop-blur-md z-10 h-screen flex justify-center items-start'>
            <div className='w-[600px] pt-5 bg-white rounded-md mt-[60px]'>

                <h2 className="text-center text-2xl font-[500] mb-[15px]">Your Carts</h2>
                <div className='h-[90px] flex justify-center items-center'>
                    <p>No item found</p>
                </div>

                <div className="h-[220px] overflow-y-scroll">

                    <div className="relative overflow-x-auto  shadow-md sm:rounded-lg">
                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 ">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        Product name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Price
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Quantity
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Total
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Action
                                    </th>
                                </tr>
                                <tbody>
                                    <Table />
                                    <Table />
                                    <Table />
                                    <Table />
                                </tbody>
                            </thead>

                        </table>
                    </div>

                </div>
                <div className="flex justify-between px-3 py-5 border-t border-t-gray-300 items-center">
                    <h3 className="font-bold">Total: 500</h3>
                    <button type="button" className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800 cursor-pointer">Checkout</button>
                </div>



            </div>
        </div >


    )
}

export default CartPopup
