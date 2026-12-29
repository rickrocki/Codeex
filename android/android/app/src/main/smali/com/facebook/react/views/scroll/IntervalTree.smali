.class public final Lcom/facebook/react/views/scroll/IntervalTree;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/Collection;
.implements Lpj1;


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Ljava/util/Collection<",
        "Lcom/facebook/react/views/scroll/VirtualView;",
        ">;",
        "Lpj1;"
    }
.end annotation


# instance fields
.field private final horizontal:Z

.field private final idToIntervalNode:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/views/scroll/IntervalNode;",
            ">;"
        }
    .end annotation
.end field

.field private root:Lcom/facebook/react/views/scroll/IntervalNode;


# direct methods
.method public constructor <init>(Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->horizontal:Z

    .line 5
    .line 6
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 7
    .line 8
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->idToIntervalNode:Ljava/util/Map;

    .line 12
    .line 13
    return-void
.end method

.method private final balance(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;
    .locals 3

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->updateHeight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->updateMax(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->balanceFactor(Lcom/facebook/react/views/scroll/IntervalNode;)I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v1, 0x1

    .line 12
    const/4 v2, 0x0

    .line 13
    if-le v0, v1, :cond_2

    .line 14
    .line 15
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->balanceFactor(Lcom/facebook/react/views/scroll/IntervalNode;)I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-gez v0, :cond_1

    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    if-eqz v0, :cond_0

    .line 30
    .line 31
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->rotateLeft(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-virtual {p1, v0}, Lcom/facebook/react/views/scroll/IntervalNode;->setLeft(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_0
    const-string p0, "[IntervalTree] node.left must not be null when performing left rotation around it"

    .line 40
    .line 41
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    return-object v2

    .line 45
    :cond_1
    :goto_0
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->rotateRight(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    return-object p0

    .line 50
    :cond_2
    const/4 v1, -0x1

    .line 51
    if-ge v0, v1, :cond_5

    .line 52
    .line 53
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->balanceFactor(Lcom/facebook/react/views/scroll/IntervalNode;)I

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    if-lez v0, :cond_4

    .line 62
    .line 63
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    if-eqz v0, :cond_3

    .line 68
    .line 69
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->rotateRight(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    invoke-virtual {p1, v0}, Lcom/facebook/react/views/scroll/IntervalNode;->setRight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 74
    .line 75
    .line 76
    goto :goto_1

    .line 77
    :cond_3
    const-string p0, "[IntervalTree] node.right must not be null when performing right rotation around it"

    .line 78
    .line 79
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    return-object v2

    .line 83
    :cond_4
    :goto_1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->rotateLeft(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    return-object p0

    .line 88
    :cond_5
    return-object p1
.end method

.method private final balanceFactor(Lcom/facebook/react/views/scroll/IntervalNode;)I
    .locals 1

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return p0

    .line 5
    :cond_0
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->height(Lcom/facebook/react/views/scroll/IntervalNode;)I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->height(Lcom/facebook/react/views/scroll/IntervalNode;)I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    sub-int/2addr v0, p0

    .line 22
    return v0
.end method

.method private final compareIntervals(Lcom/facebook/react/views/scroll/Interval;Lcom/facebook/react/views/scroll/Interval;)I
    .locals 1

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/Interval;->getStart()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/Interval;->getStart()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eq p0, v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/Interval;->getStart()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/Interval;->getStart()I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    invoke-static {p0, p1}, Lag1;->g(II)I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    return p0

    .line 24
    :cond_0
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/Interval;->getEnd()I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/Interval;->getEnd()I

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-eq p0, v0, :cond_1

    .line 33
    .line 34
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/Interval;->getEnd()I

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/Interval;->getEnd()I

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    invoke-static {p0, p1}, Lag1;->g(II)I

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    return p0

    .line 47
    :cond_1
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/Interval;->getId()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/Interval;->getId()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    invoke-virtual {p0, p1}, Ljava/lang/String;->compareTo(Ljava/lang/String;)I

    .line 56
    .line 57
    .line 58
    move-result p0

    .line 59
    return p0
.end method

.method private final delete(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return-object v0

    .line 5
    :cond_0
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    invoke-direct {p0, v1, v2}, Lcom/facebook/react/views/scroll/IntervalTree;->compareIntervals(Lcom/facebook/react/views/scroll/Interval;Lcom/facebook/react/views/scroll/Interval;)I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-gez v1, :cond_1

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    invoke-direct {p0, v1, p2}, Lcom/facebook/react/views/scroll/IntervalTree;->delete(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 24
    .line 25
    .line 26
    move-result-object p2

    .line 27
    invoke-virtual {p1, p2}, Lcom/facebook/react/views/scroll/IntervalNode;->setLeft(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_1
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-direct {p0, v1, v2}, Lcom/facebook/react/views/scroll/IntervalTree;->compareIntervals(Lcom/facebook/react/views/scroll/Interval;Lcom/facebook/react/views/scroll/Interval;)I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-lez v1, :cond_2

    .line 44
    .line 45
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    invoke-direct {p0, v1, p2}, Lcom/facebook/react/views/scroll/IntervalTree;->delete(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 50
    .line 51
    .line 52
    move-result-object p2

    .line 53
    invoke-virtual {p1, p2}, Lcom/facebook/react/views/scroll/IntervalNode;->setRight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 54
    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 58
    .line 59
    .line 60
    move-result-object p2

    .line 61
    if-nez p2, :cond_3

    .line 62
    .line 63
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 64
    .line 65
    .line 66
    move-result-object p1

    .line 67
    goto :goto_0

    .line 68
    :cond_3
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 69
    .line 70
    .line 71
    move-result-object p2

    .line 72
    if-nez p2, :cond_4

    .line 73
    .line 74
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    goto :goto_0

    .line 79
    :cond_4
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 80
    .line 81
    .line 82
    move-result-object p2

    .line 83
    if-eqz p2, :cond_6

    .line 84
    .line 85
    invoke-direct {p0, p2}, Lcom/facebook/react/views/scroll/IntervalTree;->findMin(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 86
    .line 87
    .line 88
    move-result-object p2

    .line 89
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/IntervalNode;->getVirtualView()Lcom/facebook/react/views/scroll/VirtualView;

    .line 90
    .line 91
    .line 92
    move-result-object v1

    .line 93
    invoke-virtual {p1, v1}, Lcom/facebook/react/views/scroll/IntervalNode;->setVirtualView(Lcom/facebook/react/views/scroll/VirtualView;)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 97
    .line 98
    .line 99
    move-result-object v1

    .line 100
    invoke-virtual {p1, v1}, Lcom/facebook/react/views/scroll/IntervalNode;->setInterval(Lcom/facebook/react/views/scroll/Interval;)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 104
    .line 105
    .line 106
    move-result-object v1

    .line 107
    invoke-direct {p0, v1, p2}, Lcom/facebook/react/views/scroll/IntervalTree;->delete(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 108
    .line 109
    .line 110
    move-result-object p2

    .line 111
    invoke-virtual {p1, p2}, Lcom/facebook/react/views/scroll/IntervalNode;->setRight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 112
    .line 113
    .line 114
    :goto_0
    if-nez p1, :cond_5

    .line 115
    .line 116
    return-object v0

    .line 117
    :cond_5
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->balance(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    return-object p0

    .line 122
    :cond_6
    const-string p0, "[IntervalTree] node.right must not be null when finding node\'s successor"

    .line 123
    .line 124
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    return-object v0
.end method

.method private final findMin(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;
    .locals 1

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->findMin(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    return-object p1
.end method

.method private final height(Lcom/facebook/react/views/scroll/IntervalNode;)I
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getHeight()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0

    .line 8
    :cond_0
    const/4 p0, 0x0

    .line 9
    return p0
.end method

.method private final inorderTraversal(Lcom/facebook/react/views/scroll/IntervalNode;Ljava/util/List;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/views/scroll/IntervalNode;",
            "Ljava/util/List<",
            "Lcom/facebook/react/views/scroll/VirtualView;",
            ">;)V"
        }
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-direct {p0, v0, p2}, Lcom/facebook/react/views/scroll/IntervalTree;->inorderTraversal(Lcom/facebook/react/views/scroll/IntervalNode;Ljava/util/List;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getVirtualView()Lcom/facebook/react/views/scroll/VirtualView;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-interface {p2, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/scroll/IntervalTree;->inorderTraversal(Lcom/facebook/react/views/scroll/IntervalNode;Ljava/util/List;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method private final insert(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;
    .locals 2

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-object p2

    .line 4
    :cond_0
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-direct {p0, v0, v1}, Lcom/facebook/react/views/scroll/IntervalTree;->compareIntervals(Lcom/facebook/react/views/scroll/Interval;Lcom/facebook/react/views/scroll/Interval;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-gez v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-direct {p0, v0, p2}, Lcom/facebook/react/views/scroll/IntervalTree;->insert(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 23
    .line 24
    .line 25
    move-result-object p2

    .line 26
    invoke-virtual {p1, p2}, Lcom/facebook/react/views/scroll/IntervalNode;->setLeft(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_1
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-direct {p0, v0, p2}, Lcom/facebook/react/views/scroll/IntervalTree;->insert(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 35
    .line 36
    .line 37
    move-result-object p2

    .line 38
    invoke-virtual {p1, p2}, Lcom/facebook/react/views/scroll/IntervalNode;->setRight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 39
    .line 40
    .line 41
    :goto_0
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->balance(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0
.end method

.method private final queryHelper(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/Interval;Ljava/util/Set;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/views/scroll/IntervalNode;",
            "Lcom/facebook/react/views/scroll/Interval;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt;->access$getENABLE_DEBUG_LOGS$p()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    if-eqz p1, :cond_0

    .line 9
    .line 10
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getVirtualView()Lcom/facebook/react/views/scroll/VirtualView;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    invoke-interface {v1}, Lcom/facebook/react/views/scroll/VirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move-object v1, v0

    .line 22
    :goto_0
    if-eqz p1, :cond_1

    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getVirtualView()Lcom/facebook/react/views/scroll/VirtualView;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    if-eqz v2, :cond_1

    .line 29
    .line 30
    invoke-interface {v2}, Lcom/facebook/react/views/scroll/VirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    :cond_1
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/Interval;->getStart()I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/Interval;->getEnd()I

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    new-instance v4, Ljava/lang/StringBuilder;

    .line 43
    .line 44
    const-string v5, "Check node ("

    .line 45
    .line 46
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    const-string v1, ", "

    .line 53
    .line 54
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    const-string v0, ") against interval("

    .line 61
    .line 62
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    const-string v0, ")"

    .line 75
    .line 76
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    const-string v1, "VirtualViewContainerStateExperimental:queryHelper"

    .line 84
    .line 85
    invoke-static {v1, v0}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    :cond_2
    if-eqz p1, :cond_4

    .line 89
    .line 90
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getMax()I

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/Interval;->getStart()I

    .line 95
    .line 96
    .line 97
    move-result v1

    .line 98
    if-le v0, v1, :cond_4

    .line 99
    .line 100
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 101
    .line 102
    .line 103
    move-result-object v0

    .line 104
    invoke-direct {p0, v0, p2, p3}, Lcom/facebook/react/views/scroll/IntervalTree;->queryHelper(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/Interval;Ljava/util/Set;)V

    .line 105
    .line 106
    .line 107
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    invoke-virtual {v0, p2}, Lcom/facebook/react/views/scroll/Interval;->intersects(Lcom/facebook/react/views/scroll/Interval;)Z

    .line 112
    .line 113
    .line 114
    move-result v0

    .line 115
    if-eqz v0, :cond_3

    .line 116
    .line 117
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getVirtualView()Lcom/facebook/react/views/scroll/VirtualView;

    .line 118
    .line 119
    .line 120
    move-result-object v0

    .line 121
    invoke-interface {v0}, Lcom/facebook/react/views/scroll/VirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object v0

    .line 125
    invoke-interface {p3, v0}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    :cond_3
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 129
    .line 130
    .line 131
    move-result-object v0

    .line 132
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/Interval;->getStart()I

    .line 133
    .line 134
    .line 135
    move-result v0

    .line 136
    invoke-virtual {p2}, Lcom/facebook/react/views/scroll/Interval;->getEnd()I

    .line 137
    .line 138
    .line 139
    move-result v1

    .line 140
    if-ge v0, v1, :cond_4

    .line 141
    .line 142
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 143
    .line 144
    .line 145
    move-result-object p1

    .line 146
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/views/scroll/IntervalTree;->queryHelper(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/Interval;Ljava/util/Set;)V

    .line 147
    .line 148
    .line 149
    :cond_4
    return-void
.end method

.method private final rectToInterval(Landroid/graphics/Rect;Ljava/lang/String;)Lcom/facebook/react/views/scroll/Interval;
    .locals 2

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->horizontal:Z

    .line 2
    .line 3
    const-string v0, ""

    .line 4
    .line 5
    if-eqz p0, :cond_1

    .line 6
    .line 7
    new-instance p0, Lcom/facebook/react/views/scroll/Interval;

    .line 8
    .line 9
    iget v1, p1, Landroid/graphics/Rect;->left:I

    .line 10
    .line 11
    iget p1, p1, Landroid/graphics/Rect;->right:I

    .line 12
    .line 13
    if-nez p2, :cond_0

    .line 14
    .line 15
    move-object p2, v0

    .line 16
    :cond_0
    invoke-direct {p0, v1, p1, p2}, Lcom/facebook/react/views/scroll/Interval;-><init>(IILjava/lang/String;)V

    .line 17
    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_1
    new-instance p0, Lcom/facebook/react/views/scroll/Interval;

    .line 21
    .line 22
    iget v1, p1, Landroid/graphics/Rect;->top:I

    .line 23
    .line 24
    iget p1, p1, Landroid/graphics/Rect;->bottom:I

    .line 25
    .line 26
    if-nez p2, :cond_2

    .line 27
    .line 28
    move-object p2, v0

    .line 29
    :cond_2
    invoke-direct {p0, v1, p1, p2}, Lcom/facebook/react/views/scroll/Interval;-><init>(IILjava/lang/String;)V

    .line 30
    .line 31
    .line 32
    return-object p0
.end method

.method public static synthetic rectToInterval$default(Lcom/facebook/react/views/scroll/IntervalTree;Landroid/graphics/Rect;Ljava/lang/String;ILjava/lang/Object;)Lcom/facebook/react/views/scroll/Interval;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const-string p2, ""

    .line 6
    .line 7
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/scroll/IntervalTree;->rectToInterval(Landroid/graphics/Rect;Ljava/lang/String;)Lcom/facebook/react/views/scroll/Interval;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method private final rotateLeft(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;
    .locals 2

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-virtual {v0, p1}, Lcom/facebook/react/views/scroll/IntervalNode;->setLeft(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p1, v1}, Lcom/facebook/react/views/scroll/IntervalNode;->setRight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 15
    .line 16
    .line 17
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->updateHeight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->updateMax(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->updateHeight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 24
    .line 25
    .line 26
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->updateMax(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 27
    .line 28
    .line 29
    return-object v0

    .line 30
    :cond_0
    const-string p0, "[IntervalTree] AVL node\'s right must not be null when rotating left."

    .line 31
    .line 32
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    const/4 p0, 0x0

    .line 36
    return-object p0
.end method

.method private final rotateRight(Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;
    .locals 2

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-virtual {v0, p1}, Lcom/facebook/react/views/scroll/IntervalNode;->setRight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p1, v1}, Lcom/facebook/react/views/scroll/IntervalNode;->setLeft(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 15
    .line 16
    .line 17
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->updateHeight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->updateMax(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->updateHeight(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 24
    .line 25
    .line 26
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->updateMax(Lcom/facebook/react/views/scroll/IntervalNode;)V

    .line 27
    .line 28
    .line 29
    return-object v0

    .line 30
    :cond_0
    const-string p0, "[IntervalTree] AVL node\'s left must not be null when rotating right."

    .line 31
    .line 32
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    const/4 p0, 0x0

    .line 36
    return-object p0
.end method

.method private final updateHeight(Lcom/facebook/react/views/scroll/IntervalNode;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-direct {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->height(Lcom/facebook/react/views/scroll/IntervalNode;)I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-direct {p0, v1}, Lcom/facebook/react/views/scroll/IntervalTree;->height(Lcom/facebook/react/views/scroll/IntervalNode;)I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    invoke-static {v0, p0}, Ljava/lang/Math;->max(II)I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    add-int/lit8 p0, p0, 0x1

    .line 22
    .line 23
    invoke-virtual {p1, p0}, Lcom/facebook/react/views/scroll/IntervalNode;->setHeight(I)V

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method private final updateMax(Lcom/facebook/react/views/scroll/IntervalNode;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/Interval;->getEnd()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getLeft()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const/high16 v1, -0x80000000

    .line 14
    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/IntervalNode;->getMax()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    move v0, v1

    .line 23
    :goto_0
    invoke-virtual {p1}, Lcom/facebook/react/views/scroll/IntervalNode;->getRight()Lcom/facebook/react/views/scroll/IntervalNode;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    if-eqz v2, :cond_1

    .line 28
    .line 29
    invoke-virtual {v2}, Lcom/facebook/react/views/scroll/IntervalNode;->getMax()I

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    :cond_1
    invoke-static {v0, v1}, Ljava/lang/Math;->max(II)I

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    invoke-static {p0, v0}, Ljava/lang/Math;->max(II)I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    invoke-virtual {p1, p0}, Lcom/facebook/react/views/scroll/IntervalNode;->setMax(I)V

    .line 42
    .line 43
    .line 44
    return-void
.end method


# virtual methods
.method public add(Lcom/facebook/react/views/scroll/VirtualView;)Z
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Lcom/facebook/react/views/scroll/VirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    iget-object v1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->idToIntervalNode:Ljava/util/Map;

    .line 9
    .line 10
    invoke-interface {v1, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    check-cast v1, Lcom/facebook/react/views/scroll/IntervalNode;

    .line 15
    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    iget-object v2, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 19
    .line 20
    invoke-direct {p0, v2, v1}, Lcom/facebook/react/views/scroll/IntervalTree;->delete(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    iput-object v1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 25
    .line 26
    const/4 v1, 0x0

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    const/4 v1, 0x1

    .line 29
    :goto_0
    invoke-interface {p1}, Lcom/facebook/react/views/scroll/VirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    invoke-direct {p0, v2, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->rectToInterval(Landroid/graphics/Rect;Ljava/lang/String;)Lcom/facebook/react/views/scroll/Interval;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    new-instance v3, Lcom/facebook/react/views/scroll/IntervalNode;

    .line 38
    .line 39
    const/16 v10, 0x3c

    .line 40
    .line 41
    const/4 v11, 0x0

    .line 42
    const/4 v6, 0x0

    .line 43
    const/4 v7, 0x0

    .line 44
    const/4 v8, 0x0

    .line 45
    const/4 v9, 0x0

    .line 46
    move-object v5, p1

    .line 47
    invoke-direct/range {v3 .. v11}, Lcom/facebook/react/views/scroll/IntervalNode;-><init>(Lcom/facebook/react/views/scroll/Interval;Lcom/facebook/react/views/scroll/VirtualView;IILcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 48
    .line 49
    .line 50
    iget-object p1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 51
    .line 52
    invoke-direct {p0, p1, v3}, Lcom/facebook/react/views/scroll/IntervalTree;->insert(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    iput-object p1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 57
    .line 58
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->idToIntervalNode:Ljava/util/Map;

    .line 59
    .line 60
    invoke-interface {p0, v0, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    invoke-static {}, Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt;->access$getENABLE_DEBUG_LOGS$p()Z

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    if-eqz p0, :cond_1

    .line 68
    .line 69
    invoke-interface {v5}, Lcom/facebook/react/views/scroll/VirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    invoke-interface {v5}, Lcom/facebook/react/views/scroll/VirtualView;->getContainerRelativeRect()Landroid/graphics/Rect;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    invoke-virtual {v3}, Lcom/facebook/react/views/scroll/IntervalNode;->getInterval()Lcom/facebook/react/views/scroll/Interval;

    .line 78
    .line 79
    .line 80
    move-result-object v0

    .line 81
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/Interval;->getId()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    new-instance v2, Ljava/lang/StringBuilder;

    .line 86
    .line 87
    const-string v3, "New VirtualView: ("

    .line 88
    .line 89
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    const-string p0, ", "

    .line 96
    .line 97
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 101
    .line 102
    .line 103
    const-string p0, "). Node interval "

    .line 104
    .line 105
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object p0

    .line 115
    const-string p1, "VirtualViewContainerStateExperimental:IntervalTree: add"

    .line 116
    .line 117
    invoke-static {p1, p0}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    :cond_1
    return v1
.end method

.method public bridge synthetic add(Ljava/lang/Object;)Z
    .locals 0

    .line 121
    check-cast p1, Lcom/facebook/react/views/scroll/VirtualView;

    invoke-virtual {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->add(Lcom/facebook/react/views/scroll/VirtualView;)Z

    move-result p0

    return p0
.end method

.method public addAll(Ljava/util/Collection;)Z
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Collection<",
            "+",
            "Lcom/facebook/react/views/scroll/VirtualView;",
            ">;)Z"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    const/4 v0, 0x0

    .line 9
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Lcom/facebook/react/views/scroll/VirtualView;

    .line 20
    .line 21
    invoke-virtual {p0, v1}, Lcom/facebook/react/views/scroll/IntervalTree;->add(Lcom/facebook/react/views/scroll/VirtualView;)Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_0

    .line 26
    .line 27
    const/4 v0, 0x1

    .line 28
    goto :goto_0

    .line 29
    :cond_1
    return v0
.end method

.method public clear()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->idToIntervalNode:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p0}, Ljava/util/Map;->clear()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public contains(Lcom/facebook/react/views/scroll/VirtualView;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->idToIntervalNode:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p1}, Lcom/facebook/react/views/scroll/VirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-interface {p0, p1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0
.end method

.method public final bridge contains(Ljava/lang/Object;)Z
    .locals 1

    .line 15
    instance-of v0, p1, Lcom/facebook/react/views/scroll/VirtualView;

    if-nez v0, :cond_0

    const/4 p0, 0x0

    return p0

    :cond_0
    check-cast p1, Lcom/facebook/react/views/scroll/VirtualView;

    invoke-virtual {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->contains(Lcom/facebook/react/views/scroll/VirtualView;)Z

    move-result p0

    return p0
.end method

.method public containsAll(Ljava/util/Collection;)Z
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Collection<",
            "*>;)Z"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x1

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    return v1

    .line 12
    :cond_0
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    :cond_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_2

    .line 21
    .line 22
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    check-cast v0, Lcom/facebook/react/views/scroll/VirtualView;

    .line 27
    .line 28
    invoke-virtual {p0, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->contains(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-nez v0, :cond_1

    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    return p0

    .line 36
    :cond_2
    return v1
.end method

.method public getSize()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->idToIntervalNode:Ljava/util/Map;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/util/Map;->size()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getVirtualView(Ljava/lang/String;)Lcom/facebook/react/views/scroll/VirtualView;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->idToIntervalNode:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    check-cast p0, Lcom/facebook/react/views/scroll/IntervalNode;

    .line 11
    .line 12
    if-eqz p0, :cond_0

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/IntervalNode;->getVirtualView()Lcom/facebook/react/views/scroll/VirtualView;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0

    .line 19
    :cond_0
    const/4 p0, 0x0

    .line 20
    return-object p0
.end method

.method public isEmpty()Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/IntervalTree;->size()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public iterator()Ljava/util/Iterator;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Iterator<",
            "Lcom/facebook/react/views/scroll/VirtualView;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 7
    .line 8
    invoke-direct {p0, v1, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->inorderTraversal(Lcom/facebook/react/views/scroll/IntervalNode;Ljava/util/List;)V

    .line 9
    .line 10
    .line 11
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final query(Landroid/graphics/Rect;)Ljava/util/Set;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/graphics/Rect;",
            ")",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    const/4 v1, 0x2

    .line 6
    invoke-static {p0, p1, v0, v1, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->rectToInterval$default(Lcom/facebook/react/views/scroll/IntervalTree;Landroid/graphics/Rect;Ljava/lang/String;ILjava/lang/Object;)Lcom/facebook/react/views/scroll/Interval;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    new-instance v1, Ljava/util/HashSet;

    .line 11
    .line 12
    invoke-direct {v1}, Ljava/util/HashSet;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-static {}, Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt;->access$getENABLE_DEBUG_LOGS$p()Z

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    const-string v3, "VirtualViewContainerStateExperimental:query"

    .line 20
    .line 21
    if-eqz v2, :cond_0

    .line 22
    .line 23
    new-instance v2, Ljava/lang/StringBuilder;

    .line 24
    .line 25
    const-string v4, "Querying tree for rect "

    .line 26
    .line 27
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    invoke-static {v3, p1}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    :cond_0
    iget-object p1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 41
    .line 42
    invoke-direct {p0, p1, v0, v1}, Lcom/facebook/react/views/scroll/IntervalTree;->queryHelper(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/Interval;Ljava/util/Set;)V

    .line 43
    .line 44
    .line 45
    invoke-static {}, Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt;->access$getENABLE_DEBUG_LOGS$p()Z

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    if-eqz p0, :cond_1

    .line 50
    .line 51
    new-instance p0, Ljava/lang/StringBuilder;

    .line 52
    .line 53
    const-string p1, "Query results: "

    .line 54
    .line 55
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-static {v3, p0}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    :cond_1
    return-object v1
.end method

.method public remove(Lcom/facebook/react/views/scroll/VirtualView;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->idToIntervalNode:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p1}, Lcom/facebook/react/views/scroll/VirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    check-cast v0, Lcom/facebook/react/views/scroll/IntervalNode;

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    iget-object v1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 19
    .line 20
    invoke-direct {p0, v1, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->delete(Lcom/facebook/react/views/scroll/IntervalNode;Lcom/facebook/react/views/scroll/IntervalNode;)Lcom/facebook/react/views/scroll/IntervalNode;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    iput-object v0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 25
    .line 26
    iget-object p0, p0, Lcom/facebook/react/views/scroll/IntervalTree;->idToIntervalNode:Ljava/util/Map;

    .line 27
    .line 28
    invoke-interface {p1}, Lcom/facebook/react/views/scroll/VirtualView;->getVirtualViewID()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-interface {p0, p1}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    const/4 p0, 0x1

    .line 36
    return p0

    .line 37
    :cond_0
    const/4 p0, 0x0

    .line 38
    return p0
.end method

.method public final bridge remove(Ljava/lang/Object;)Z
    .locals 1

    .line 39
    instance-of v0, p1, Lcom/facebook/react/views/scroll/VirtualView;

    if-nez v0, :cond_0

    const/4 p0, 0x0

    return p0

    :cond_0
    check-cast p1, Lcom/facebook/react/views/scroll/VirtualView;

    invoke-virtual {p0, p1}, Lcom/facebook/react/views/scroll/IntervalTree;->remove(Lcom/facebook/react/views/scroll/VirtualView;)Z

    move-result p0

    return p0
.end method

.method public removeAll(Ljava/util/Collection;)Z
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Collection<",
            "*>;)Z"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    const/4 v0, 0x0

    .line 9
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Lcom/facebook/react/views/scroll/VirtualView;

    .line 20
    .line 21
    invoke-virtual {p0, v1}, Lcom/facebook/react/views/scroll/IntervalTree;->remove(Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_0

    .line 26
    .line 27
    const/4 v0, 0x1

    .line 28
    goto :goto_0

    .line 29
    :cond_1
    return v0
.end method

.method public retainAll(Ljava/util/Collection;)Z
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Collection<",
            "*>;)Z"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/Error;

    .line 5
    .line 6
    const-string p1, "IntervalTree does not support retainAll yet"

    .line 7
    .line 8
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public final bridge size()I
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/scroll/IntervalTree;->getSize()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public toArray()[Ljava/lang/Object;
    .locals 0

    .line 9
    invoke-static {p0}, Lpy0;->h(Ljava/util/Collection;)[Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public toArray([Ljava/lang/Object;)[Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/lang/Object;",
            ">([TT;)[TT;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0, p1}, Lpy0;->i(Ljava/util/Collection;[Ljava/lang/Object;)[Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method public final traverse()Ljava/util/List;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/facebook/react/views/scroll/VirtualView;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lcom/facebook/react/views/scroll/IntervalTree;->root:Lcom/facebook/react/views/scroll/IntervalNode;

    .line 7
    .line 8
    invoke-direct {p0, v1, v0}, Lcom/facebook/react/views/scroll/IntervalTree;->inorderTraversal(Lcom/facebook/react/views/scroll/IntervalNode;Ljava/util/List;)V

    .line 9
    .line 10
    .line 11
    return-object v0
.end method
