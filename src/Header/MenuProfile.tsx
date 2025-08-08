import { Menu,  Avatar, Switch } from '@mantine/core';
import { 
  IconMessageCircle,
   IconUserCircle,
  IconMoonFilled,
  IconSun,
  IconMoonStars,
  IconLogout2,
} from '@tabler/icons-react';
import { useState } from 'react';

const MenuProfile = ()=> {

  const [value, setValue] = useState(false);
  const [opened, setOpened] = useState(false);
  return (
    <Menu shadow="md" width={200} opened={opened} onChange={setOpened}>
      <Menu.Target>
        <div className="flex items-center gap-2 cursor-pointer">
                        Mangesh Patil
                        <Avatar src="/mangesh.jpg" alt="it's me" />
                    </div> 
      </Menu.Target>

      <Menu.Dropdown onChange={()=>setOpened(true)}>
         <Menu.Item leftSection={<IconUserCircle size={14} />}>
          Profile
        </Menu.Item>
        <Menu.Item leftSection={<IconMessageCircle size={14} />}>
          Messages
        </Menu.Item> 
        <Menu.Item
          leftSection={<IconMoonFilled size={14} />}
          rightSection={
            <Switch checked={value} onChange={(e)=>setValue(e.target.checked)}
            size="md"
            color="dark.4"
            onLabel={<IconSun size={16} stroke={2.5} color="var(--mantine-color-yellow-4)" />}
            offLabel={<IconMoonStars size={16} stroke={2.5} color="var(--mantine-color-blue-6)" />}
          />
          }
        >
          Dark Mode
        </Menu.Item>

        <Menu.Divider />

       
        <Menu.Item
          color="red"
          leftSection={<IconLogout2 size={14} />}
        >
          Logout
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
export default MenuProfile;