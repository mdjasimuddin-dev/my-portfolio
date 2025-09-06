import Image from 'next/image';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

const TabFilter = () => {
    return (
        <div>
            <Tabs>
                <TabList className="text-center">
                    <Tab>Web Design</Tab>
                    <Tab>Web Development</Tab>
                    <Tab>Apps Development</Tab>
                    <Tab>UI Design</Tab>
                    <Tab>Graphics Design</Tab>
                </TabList>

                <TabPanel>
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 my-10 m-2'>
                        {
                            Array.from({ length: 4 }).map((item, index) => {
                                return (

                                    <div key={index} className="card bg-base-100 shadow-sm">
                                        <figure>
                                            <Image width={400} height={400}
                                                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                                alt="Shoes" />
                                        </figure>
                                        <div className="card-body">
                                            <h2 className="card-title">
                                                Card Title
                                                <div className="badge badge-secondary">NEW</div>
                                            </h2>
                                            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                            <div className="card-actions justify-end">
                                                <div className="badge badge-outline">Fashion</div>
                                                <div className="badge badge-outline">Products</div>
                                            </div>
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </TabPanel>
                <TabPanel>
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 my-10'>
                        {
                            Array.from({ length: 6 }).map((item, index) => {
                                return (

                                    <div key={index} className="card bg-base-100 shadow-sm">
                                        <figure>
                                            <Image height={400} width={400}
                                                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                                alt="Shoes" />
                                        </figure>
                                        <div className="card-body">
                                            <h2 className="card-title">
                                                Card Title
                                                <div className="badge badge-secondary">NEW</div>
                                            </h2>
                                            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                            <div className="card-actions justify-end">
                                                <div className="badge badge-outline">Fashion</div>
                                                <div className="badge badge-outline">Products</div>
                                            </div>
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </TabPanel>
                <TabPanel>
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 my-10'>
                        {
                            Array.from({ length: 2 }).map((item, index) => {
                                return (

                                    <div key={index} className="card bg-base-100 shadow-sm">
                                        <figure>
                                            <Image height={400} width={400}
                                                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                                alt="Shoes" />
                                        </figure>
                                        <div className="card-body">
                                            <h2 className="card-title">
                                                Card Title
                                                <div className="badge badge-secondary">NEW</div>
                                            </h2>
                                            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                            <div className="card-actions justify-end">
                                                <div className="badge badge-outline">Fashion</div>
                                                <div className="badge badge-outline">Products</div>
                                            </div>
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </TabPanel>
                <TabPanel>
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 my-10'>
                        {
                            Array.from({ length: 1 }).map((item, index) => {
                                return (

                                    <div key={index} className="card bg-base-100 shadow-sm">
                                        <figure>
                                            <Image height={400} width={400}
                                                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                                alt="Shoes" />
                                        </figure>
                                        <div className="card-body">
                                            <h2 className="card-title">
                                                Card Title
                                                <div className="badge badge-secondary">NEW</div>
                                            </h2>
                                            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                            <div className="card-actions justify-end">
                                                <div className="badge badge-outline">Fashion</div>
                                                <div className="badge badge-outline">Products</div>
                                            </div>
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </TabPanel>
                <TabPanel>
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 my-10'>
                        {
                            Array.from({ length: 3 }).map((item, index) => {
                                return (

                                    <div key={index} className="card bg-base-100 shadow-sm">
                                        <figure>
                                            <Image height={400} width={400}
                                                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                                alt="Shoes" />
                                        </figure>
                                        <div className="card-body">
                                            <h2 className="card-title">
                                                Card Title
                                                <div className="badge badge-secondary">NEW</div>
                                            </h2>
                                            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                            <div className="card-actions justify-end">
                                                <div className="badge badge-outline">Fashion</div>
                                                <div className="badge badge-outline">Products</div>
                                            </div>
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default TabFilter;