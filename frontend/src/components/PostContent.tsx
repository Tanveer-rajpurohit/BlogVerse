
import React, { type JSX } from 'react';

interface Block {
  id: string;
  type: 'header' | 'paragraph' | 'list' | 'embed' | 'image';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
}

interface PostContentProps {
  content: {
    blocks: Block[];
  };
}

const PostContent: React.FC<PostContentProps> = ({ content }) => {
  if (!content || !content.blocks) {
    return null;
  }

  const renderBlock = (block: Block) => {
    switch (block.type) {
      case 'header':
        { const HeaderTag = `h${block.data.level}` as keyof JSX.IntrinsicElements;
        return (
          <HeaderTag
            key={block.id}
            dangerouslySetInnerHTML={{ __html: block.data.text }}
          />
        ); }
      
      case 'paragraph':
        return <p key={block.id} dangerouslySetInnerHTML={{ __html: block.data.text }} />;

      case 'list':
        { const listItems = block.data.items.map((item: string, index: number) => (
          <li key={`${block.id}-${index}`} dangerouslySetInnerHTML={{ __html: item }} />
        ));
        return block.data.style === 'ordered' 
          ? <ol key={block.id}>{listItems}</ol> 
          : <ul key={block.id}>{listItems}</ul>; }

      case 'embed':
        return (
          <div key={block.id} className="my-4 relative" style={{ paddingBottom: '56.25%', height: 0 }}>
            <iframe
              src={block.data.embed}
              frameBorder="0"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={block.data.caption || 'Embedded Content'}
              className="rounded-lg absolute top-0 left-0 w-full h-full"
            />
          </div>
        );

      default:
        return <p key={block.id} className="text-red-500">Unsupported block type: {block.type}</p>;
    }
  };

  return (
    <div className="prose lg:prose-xl max-w-full">
      {content.blocks.map(block => renderBlock(block))}
    </div>
  );
};

export default PostContent;