.class public final Lcom/facebook/react/uimanager/events/TouchEventCoalescingKeyHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final downTimeToCoalescingKey:Landroid/util/SparseIntArray;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/util/SparseIntArray;

    .line 5
    .line 6
    invoke-direct {v0}, Landroid/util/SparseIntArray;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/facebook/react/uimanager/events/TouchEventCoalescingKeyHelper;->downTimeToCoalescingKey:Landroid/util/SparseIntArray;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final addCoalescingKey(J)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/events/TouchEventCoalescingKeyHelper;->downTimeToCoalescingKey:Landroid/util/SparseIntArray;

    .line 2
    .line 3
    long-to-int p1, p1

    .line 4
    const/4 p2, 0x0

    .line 5
    invoke-virtual {p0, p1, p2}, Landroid/util/SparseIntArray;->put(II)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final getCoalescingKey(J)S
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/events/TouchEventCoalescingKeyHelper;->downTimeToCoalescingKey:Landroid/util/SparseIntArray;

    .line 2
    .line 3
    long-to-int p1, p1

    .line 4
    const/4 p2, -0x1

    .line 5
    invoke-virtual {p0, p1, p2}, Landroid/util/SparseIntArray;->get(II)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-eq p0, p2, :cond_0

    .line 10
    .line 11
    const p1, 0xffff

    .line 12
    .line 13
    .line 14
    and-int/2addr p0, p1

    .line 15
    int-to-short p0, p0

    .line 16
    return p0

    .line 17
    :cond_0
    const-string p0, "Tried to get non-existent cookie"

    .line 18
    .line 19
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    return p0
.end method

.method public final hasCoalescingKey(J)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/events/TouchEventCoalescingKeyHelper;->downTimeToCoalescingKey:Landroid/util/SparseIntArray;

    .line 2
    .line 3
    long-to-int p1, p1

    .line 4
    const/4 p2, -0x1

    .line 5
    invoke-virtual {p0, p1, p2}, Landroid/util/SparseIntArray;->get(II)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-eq p0, p2, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public final incrementCoalescingKey(J)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/events/TouchEventCoalescingKeyHelper;->downTimeToCoalescingKey:Landroid/util/SparseIntArray;

    .line 2
    .line 3
    long-to-int p1, p1

    .line 4
    const/4 p2, -0x1

    .line 5
    invoke-virtual {v0, p1, p2}, Landroid/util/SparseIntArray;->get(II)I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eq v0, p2, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lcom/facebook/react/uimanager/events/TouchEventCoalescingKeyHelper;->downTimeToCoalescingKey:Landroid/util/SparseIntArray;

    .line 12
    .line 13
    add-int/lit8 v0, v0, 0x1

    .line 14
    .line 15
    invoke-virtual {p0, p1, v0}, Landroid/util/SparseIntArray;->put(II)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    const-string p0, "Tried to increment non-existent cookie"

    .line 20
    .line 21
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public final removeCoalescingKey(J)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/events/TouchEventCoalescingKeyHelper;->downTimeToCoalescingKey:Landroid/util/SparseIntArray;

    .line 2
    .line 3
    long-to-int p1, p1

    .line 4
    invoke-virtual {p0, p1}, Landroid/util/SparseIntArray;->delete(I)V

    .line 5
    .line 6
    .line 7
    return-void
.end method
