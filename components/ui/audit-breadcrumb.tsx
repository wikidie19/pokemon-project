'use client';

import { ChevronRight } from 'lucide-react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';

interface BreadcrumbStep {
  label: string;
  path: string;
}

interface AuditBreadcrumbProps {
  steps?: BreadcrumbStep[];
}

const defaultSteps: BreadcrumbStep[] = [
  { label: 'GA Audit', path: '/audit/ga-audit' },
  { label: 'Audit Result', path: '/audit/audit-result' },
  { label: 'Tag Setup', path: '/audit/tag-setup' },
  { label: 'Implement Tag', path: '/audit/tag-setup-history' },
];

const tagSetupSteps: BreadcrumbStep[] = [
  { label: 'Tag Setup', path: '/audit/tag-setup' },
  { label: 'Result Details', path: '/audit/review-result' },
  { label: 'Implement Tag', path: '/audit/implement-tag' },
];

const defaultPathToStepMap: Record<string, number> = {
  '/audit/ga-audit': 0,
  '/audit/audit-result': 1,
  '/audit/review-result': 1,
  '/audit/tag-setup': 2,
  '/audit/implement-tag': 3,
  '/audit/tag-setup-history': 3,
};

const tagSetupPathToStepMap: Record<string, number> = {
  '/audit/tag-setup': 0,
  '/audit/review-result': 1,
  '/audit/implement-tag': 2,
};

export function AuditBreadcrumb({ steps }: AuditBreadcrumbProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const auditType = searchParams.get('auditType');

  const { dynamicSteps, dynamicPathToStepMap } = useMemo(() => {
    const isTagSetupSpecificPath =
      pathname === '/audit/tag-setup' ||
      pathname === '/audit/implement-tag' ||
      pathname.includes('/audit/tag-setup');

    // If auditType is 'tag-setup' or we're on a tag-setup specific path, use tag setup steps
    if (auditType === 'tag-setup' || isTagSetupSpecificPath) {
      return {
        dynamicSteps: steps || tagSetupSteps,
        dynamicPathToStepMap: tagSetupPathToStepMap,
      };
    }
    return {
      dynamicSteps: steps || defaultSteps,
      dynamicPathToStepMap: defaultPathToStepMap,
    };
  }, [auditType, pathname, steps]);

  const getCurrentStepIndex = () => {
    if (dynamicPathToStepMap[pathname] !== undefined) {
      return dynamicPathToStepMap[pathname];
    }

    for (let i = 0; i < dynamicSteps.length; i++) {
      if (pathname.includes(dynamicSteps[i].path)) {
        return i;
      }
    }
    return -1; // No matching step found
  };

  const isStepActive = (stepIndex: number) => {
    const currentStepIndex = getCurrentStepIndex();
    return stepIndex === currentStepIndex;
  };

  const isCurrentStep = (stepIndex: number) => {
    const currentStepIndex = getCurrentStepIndex();
    return stepIndex === currentStepIndex;
  };

  return (
    <div className="flex items-center gap-2 text-sm mb-8">
      {dynamicSteps.map((step, index) => (
        <div key={step.path} className="flex items-center gap-2">
          <span
            className={`${isStepActive(index) ? 'text-[#00EDC0]' : 'text-[#006156]'} ${
              isCurrentStep(index) ? '' : ''
            }`}
          >
            {step.label}
          </span>
          {index < dynamicSteps.length - 1 && (
            <ChevronRight
              className={`h-4 w-4 ${isStepActive(index) && isStepActive(index + 1) ? 'text-[#009E94]' : 'text-[#006156]'}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
