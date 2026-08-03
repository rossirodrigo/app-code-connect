import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FeedTabs } from '../components/molecules/FeedTabs/FeedTabs'
import type { FeedPost } from '../components/organisms/FeedCard/FeedCard'
import { FeedCard } from '../components/organisms/FeedCard/FeedCard'
import { Menu } from '../components/organisms/Menu/Menu'
import { SearchFilters } from '../components/organisms/SearchFilters/SearchFilters'
import { FeedLayout } from '../components/templates/FeedLayout/FeedLayout'
import { useAuth } from '../context/AuthContext'

const author = { handle: '@julio', avatarSrc: '/images/feed/avatar.png' }

const basePost: Omit<FeedPost, 'id' | 'imageSrc'> = {
  title: 'Titulo do post em duas linhas',
  description:
    'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint.',
  tags: ['React', 'React', 'React', 'React'],
  author,
  likes: 12,
  shares: 12,
  comments: 12,
}

const posts: FeedPost[] = [
  { ...basePost, id: '1', imageSrc: '/images/feed/card-1.png' },
  { ...basePost, id: '2', imageSrc: '/images/feed/card-2.png' },
  { ...basePost, id: '3', imageSrc: '/images/feed/card-3.png' },
  { ...basePost, id: '4', imageSrc: '/images/feed/card-4.png' },
  { ...basePost, id: '5', imageSrc: '/images/feed/card-5.png' },
  { ...basePost, id: '6', imageSrc: '/images/feed/card-6.png' },
]

const filters = ['Front-end', 'React', 'Acessibilidade']

export function FeedPage() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState(0)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <FeedLayout menu={<Menu onLogout={handleLogout} />}>
      <SearchFilters filters={filters} />
      <div className="flex flex-col items-center gap-8">
        <FeedTabs tabs={['Recentes', 'Populares']} activeIndex={activeTab} onSelect={setActiveTab} />
        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
          {posts.map((post) => (
            <FeedCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </FeedLayout>
  )
}
