.class public final Lzh0;
.super Lt0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public final onInitializeAccessibilityNodeInfo(Landroid/view/View;Lg1;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Lt0;->onInitializeAccessibilityNodeInfo(Landroid/view/View;Lg1;)V

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Lei0;->includeChildForAccessibility(Landroid/view/View;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    const/4 p0, 0x0

    .line 11
    iget-object p1, p2, Lg1;->a:Landroid/view/accessibility/AccessibilityNodeInfo;

    .line 12
    .line 13
    invoke-virtual {p1, p0}, Landroid/view/accessibility/AccessibilityNodeInfo;->setParent(Landroid/view/View;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method
