import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import * as React from 'react';

import { ButtonProps, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
  };
  const handlePrevious = () => {
    handlePageChange(currentPage - 1);
  };
  const handleNext = () => {
    handlePageChange(currentPage + 1);
  };

  // Smart pagination logic
  const getPageNumbers = () => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      // Show left ellipsis if needed
      if (currentPage > 3) {
        pages.push('ellipsis');
      }
      // Show neighbors and current
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      // Show right ellipsis if needed
      if (currentPage < totalPages - 2) {
        pages.push('ellipsis');
      }
      // Always show last page
      pages.push(totalPages);
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <nav>
      <PaginationContent>
        <PaginationPrevious onClick={handlePrevious} disabled={currentPage === 1} />
        {pageNumbers.map((page, idx) => {
          if (page === 'ellipsis') {
            // Determine if this is a left or right ellipsis
            const isLeft = idx < pageNumbers.indexOf(currentPage - 1);
            const jumpPage = isLeft
              ? Math.max(1, currentPage - 2)
              : Math.min(totalPages, currentPage + 2);
            return (
              <PaginationItem key={`ellipsis-${idx}`}>
                <button
                  type="button"
                  onClick={() => handlePageChange(jumpPage)}
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-md hover:bg-accent transition',
                    'bg-transparent text-muted-foreground',
                    'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'
                  )}
                  aria-label={isLeft ? `Jump back 2 pages` : `Jump forward 2 pages`}
                >
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">More pages</span>
                </button>
              </PaginationItem>
            );
          } else {
            return (
              <PaginationItem key={page}>
                <PaginationLink
                  isActive={page === currentPage}
                  onClick={() => handlePageChange(page as number)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Go to page ${page}`}
                  className={
                    page === currentPage ? '!bg-[#002F2C] !text-white !border-[#014C48]' : ''
                  }
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            );
          }
        })}
        <PaginationNext onClick={handleNext} disabled={currentPage === totalPages} />
      </PaginationContent>
    </nav>
  );
};

const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentProps<'ul'>>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} className={cn('flex flex-row items-center gap-1', className)} {...props} />
  )
);
PaginationContent.displayName = 'PaginationContent';

const PaginationItem = React.forwardRef<HTMLSpanElement, React.ComponentProps<'span'>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      className={cn('flex h-9 w-9 items-center justify-center rounded-md', className)}
      {...props}
    />
  )
);
PaginationItem.displayName = 'PaginationItem';

type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<ButtonProps, 'size'> &
  React.ComponentProps<'a'>;

const PaginationLink = ({ className, isActive, size = 'icon', ...props }: PaginationLinkProps) => (
  <a
    aria-current={isActive ? 'page' : undefined}
    className={cn(
      buttonVariants({
        variant: isActive ? 'outline' : 'ghost',
        size,
      }),
      'cursor-pointer',
      className
    )}
    {...props}
  />
);
PaginationLink.displayName = 'PaginationLink';

const PaginationPrevious = ({
  className,
  onClick,
  disabled,
  ...props
}: React.ComponentProps<typeof PaginationLink> & { disabled?: boolean }) => (
  <PaginationLink
    aria-label="Go to previous page"
    size="default"
    className={cn('gap-1 pl-2.5', disabled && 'pointer-events-none opacity-50', className)}
    onClick={disabled ? undefined : onClick}
    aria-disabled={disabled}
    tabIndex={disabled ? -1 : 0}
    {...props}
  >
    <ChevronLeft className="h-4 w-4" />
    <span>Previous</span>
  </PaginationLink>
);
PaginationPrevious.displayName = 'PaginationPrevious';

const PaginationNext = ({
  className,
  onClick,
  disabled,
  ...props
}: React.ComponentProps<typeof PaginationLink> & { disabled?: boolean }) => (
  <PaginationLink
    aria-label="Go to next page"
    size="default"
    className={cn('gap-1 pr-2.5', disabled && 'pointer-events-none opacity-50', className)}
    onClick={disabled ? undefined : onClick}
    aria-disabled={disabled}
    tabIndex={disabled ? -1 : 0}
    {...props}
  >
    <span>Next</span>
    <ChevronRight className="h-4 w-4" />
  </PaginationLink>
);
PaginationNext.displayName = 'PaginationNext';

const PaginationEllipsis = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span
    aria-hidden
    className={cn('flex h-9 w-9 items-center justify-center', className)}
    {...props}
  >
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More pages</span>
  </span>
);
PaginationEllipsis.displayName = 'PaginationEllipsis';

export {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
