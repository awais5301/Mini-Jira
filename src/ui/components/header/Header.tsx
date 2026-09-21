import { Input, Avatar } from 'antd';
import type { GetProps } from 'antd';
import { AudioOutlined, UserOutlined } from '@ant-design/icons';

import Tabs from './Tabs';
import useActive from '../../hooks/useActivats';
import useMe from '../../hooks/useMe';
import Card from '../user/Card';

type SearchProps = GetProps<typeof Input.Search>;

const { Search } = Input;

const suffix = (
    <AudioOutlined
        style={{
            fontSize: 16,
            color: '#1677ff',
        }}
    />
);

const onSearch: SearchProps['onSearch'] = (value, _e, info) => {
    console.log(info?.source, value);
};


const Header = () => {

    const { avatar } = useMe();

    const { activate, isActive } = useActive('section1');

    return (
        <div className="flex items-center justify-between bg-white h-16 px-6">

   
            <div className="flex gap-10 items-center">

                <Tabs
                    name="Board"
                    active={isActive('section1')}
                    onclick={() => activate('section1')}
                />

                <Tabs
                    name="Ticket Details"
                    active={isActive('section2')}
                    onclick={() => activate('section2')}
                />

            </div>


            <div className="flex gap-5 items-center">

                <Search
                    placeholder="Search..."
                    allowClear
                    onSearch={onSearch}
                    suffix={suffix}
                    style={{
                        width: 200,
                    }}
                />

                <div className="relative group">

                    <Avatar
                        src={avatar}
                        size={32}
                        icon={<UserOutlined />}
                        className="cursor-pointer"
                    />

                    <div className="hidden group-hover:block absolute right-0 top-full pt-2 z-50">
                        <Card />
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Header;