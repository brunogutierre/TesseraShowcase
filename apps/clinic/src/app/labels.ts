import type { TesLabels } from '@brunogutierre/tessera';

/**
 * Tessera's built-in strings (screen-reader labels, button names), as $localize messages so each
 * locale build carries its own. Built on call: $localize runs once the locale is loaded.
 */
export function tesseraLabels(): TesLabels {
  return {
    close: $localize`:@@tes.close:Close`,
    dismiss: $localize`:@@tes.dismiss:Dismiss`,
    loading: $localize`:@@tes.loading:Loading`,
    noResults: $localize`:@@tes.noResults:No results`,
    optional: $localize`:@@tes.optional:optional`,
    breadcrumbs: $localize`:@@tes.breadcrumbs:Breadcrumb`,
    notifications: $localize`:@@tes.notifications:Notifications`,
    firstPage: $localize`:@@tes.firstPage:First page`,
    previousPage: $localize`:@@tes.previousPage:Previous page`,
    nextPage: $localize`:@@tes.nextPage:Next page`,
    lastPage: $localize`:@@tes.lastPage:Last page`,
    itemsPerPage: $localize`:@@tes.itemsPerPage:Items per page`,
    pagination: $localize`:@@tes.pagination:Pagination`,
    previousMonth: $localize`:@@tes.previousMonth:Previous month`,
    nextMonth: $localize`:@@tes.nextMonth:Next month`,
    chooseDate: $localize`:@@tes.chooseDate:Choose date`,
    sortAscending: $localize`:@@tes.sortAscending:sorted ascending`,
    sortDescending: $localize`:@@tes.sortDescending:sorted descending`,
    pageRange: (first, last, total) =>
      $localize`:@@tes.pageRange:${first}:first:–${last}:last: of ${total}:total:`,
    remove: (item) => $localize`:@@tes.remove:Remove ${item}:item:`,
    tones: {
      info: $localize`:@@tes.tone.info:Information`,
      success: $localize`:@@tes.tone.success:Success`,
      warning: $localize`:@@tes.tone.warning:Warning`,
      danger: $localize`:@@tes.tone.danger:Error`,
    },
    increase: $localize`:@@tes.increase:increase`,
    decrease: $localize`:@@tes.decrease:decrease`,
    steps: $localize`:@@tes.steps:Steps`,
    stepComplete: $localize`:@@tes.stepComplete:completed`,
    stepInvalid: $localize`:@@tes.stepInvalid:has errors`,
    noTags: $localize`:@@tes.noTags:No tags`,
  };
}
