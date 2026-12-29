.class final Lcom/facebook/react/views/scroll/IntervalNode;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private height:I

.field private interval:Lcom/facebook/react/views/scroll/Interval;

.field private left:Lcom/facebook/react/views/scroll/IntervalNode;

.field private max:I

.field private right:Lcom/facebook/react/views/scroll/IntervalNode;

.field private virtualView:Lcom/facebook/react/views/scroll/VirtualView;


# direct methods
.method public constructor <init>(Lcom/facebook/react/views/scroll/Interval;Lcom/facebook/react/views/scroll/VirtualView;IILcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 40
    iput-object p1, p0, Lcom/facebook/react/views/scroll/IntervalNode;->interval:Lcom/facebook/react/views/scroll/Interval;

    .line 41
    iput-object p2, p0, Lcom/facebook/react/views/scroll/IntervalNode;->virtualView:Lcom/facebook/react/views/scroll/VirtualView;

    .line 42
    iput p3, p0, Lcom/facebook/react/views/scroll/IntervalNode;->max:I

    .line 43
    iput p4, p0, Lcom/facebook/react/views/scroll/IntervalNode;->height:I

    .line 44
    iput-object p5, p0, Lcom/facebook/react/views/scroll/IntervalNode;->left:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 45
    iput-object p6, p0, Lcom/facebook/react/views/scroll/IntervalNode;->right:Lcom/facebook/react/views/scroll/IntervalNode;

    return-void
.end method

.method public synthetic constructor <init>(Lcom/facebook/react/views/scroll/Interval;Lcom/facebook/react/views/scroll/VirtualView;IILcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 7

    .line 1
    and-int/lit8 p8, p7, 0x4

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/Interval;->getEnd()I

    .line 6
    .line 7
    .line 8
    move-result p3

    .line 9
    :cond_0
    move v3, p3

    .line 10
    and-int/lit8 p3, p7, 0x8

    .line 11
    .line 12
    if-eqz p3, :cond_1

    .line 13
    .line 14
    const/4 p4, 0x1

    .line 15
    :cond_1
    move v4, p4

    .line 16
    and-int/lit8 p3, p7, 0x10

    .line 17
    .line 18
    const/4 p4, 0x0

    .line 19
    if-eqz p3, :cond_2

    .line 20
    .line 21
    move-object v5, p4

    .line 22
    goto :goto_0

    .line 23
    :cond_2
    move-object v5, p5

    .line 24
    :goto_0
    and-int/lit8 p7, p7, 0x20

    .line 25
    .line 26
    if-eqz p7, :cond_3

    .line 27
    .line 28
    move-object v6, p4

    .line 29
    :goto_1
    move-object v0, p0

    .line 30
    move-object v1, p1

    .line 31
    move-object v2, p2

    .line 32
    goto :goto_2

    .line 33
    :cond_3
    move-object v6, p6

    .line 34
    goto :goto_1

    .line 35
    :goto_2
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/views/scroll/IntervalNode;-><init>(Lcom/facebook/react/views/scroll/Interval;Lcom/facebook/react/views/scroll/VirtualView;IILcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 36
    .line 37
    .line 38
    return-void
.end method


# virtual methods
.method public final getHeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/scroll/IntervalNode;->height:I

    .line 2
    .line 3
    return p0
.end method

.method public final getInterval()Lcom/facebook/react/views/scroll/Interval;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalNode;->interval:Lcom/facebook/react/views/scroll/Interval;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLeft()Lcom/facebook/react/views/scroll/IntervalNode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalNode;->left:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMax()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/scroll/IntervalNode;->max:I

    .line 2
    .line 3
    return p0
.end method

.method public final getRight()Lcom/facebook/react/views/scroll/IntervalNode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalNode;->right:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getVirtualView()Lcom/facebook/react/views/scroll/VirtualView;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalNode;->virtualView:Lcom/facebook/react/views/scroll/VirtualView;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setHeight(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/scroll/IntervalNode;->height:I

    .line 2
    .line 3
    return-void
.end method

.method public final setInterval(Lcom/facebook/react/views/scroll/Interval;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/views/scroll/IntervalNode;->interval:Lcom/facebook/react/views/scroll/Interval;

    .line 5
    .line 6
    return-void
.end method

.method public final setLeft(Lcom/facebook/react/views/scroll/IntervalNode;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/IntervalNode;->left:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 2
    .line 3
    return-void
.end method

.method public final setMax(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/scroll/IntervalNode;->max:I

    .line 2
    .line 3
    return-void
.end method

.method public final setRight(Lcom/facebook/react/views/scroll/IntervalNode;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/IntervalNode;->right:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 2
    .line 3
    return-void
.end method

.method public final setVirtualView(Lcom/facebook/react/views/scroll/VirtualView;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/views/scroll/IntervalNode;->virtualView:Lcom/facebook/react/views/scroll/VirtualView;

    .line 5
    .line 6
    return-void
.end method
