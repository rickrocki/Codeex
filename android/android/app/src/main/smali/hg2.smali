.class public final Lhg2;
.super Landroid/view/OrientationEventListener;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:Lig2;


# direct methods
.method public constructor <init>(Lig2;Landroid/content/Context;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lhg2;->a:Lig2;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Landroid/view/OrientationEventListener;-><init>(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final onOrientationChanged(I)V
    .locals 7

    .line 1
    const/4 v0, -0x1

    .line 2
    if-eq p1, v0, :cond_d

    .line 3
    .line 4
    iget-object v1, p0, Lhg2;->a:Lig2;

    .line 5
    .line 6
    iget v2, v1, Lig2;->e:I

    .line 7
    .line 8
    const/4 v3, 0x1

    .line 9
    const/4 v4, 0x2

    .line 10
    const/4 v5, 0x3

    .line 11
    const/4 v6, 0x0

    .line 12
    if-ne v2, v0, :cond_3

    .line 13
    .line 14
    const/16 v0, 0x2d

    .line 15
    .line 16
    if-ltz p1, :cond_0

    .line 17
    .line 18
    if-lt p1, v0, :cond_5

    .line 19
    .line 20
    :cond_0
    const/16 v1, 0x87

    .line 21
    .line 22
    if-gt v0, p1, :cond_1

    .line 23
    .line 24
    if-lt p1, v1, :cond_7

    .line 25
    .line 26
    :cond_1
    const/16 v0, 0xe1

    .line 27
    .line 28
    if-gt v1, p1, :cond_2

    .line 29
    .line 30
    if-lt p1, v0, :cond_9

    .line 31
    .line 32
    :cond_2
    if-gt v0, p1, :cond_5

    .line 33
    .line 34
    const/16 v0, 0x13b

    .line 35
    .line 36
    if-ge p1, v0, :cond_5

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_3
    if-ltz p1, :cond_4

    .line 40
    .line 41
    const/16 v0, 0x28

    .line 42
    .line 43
    if-lt p1, v0, :cond_5

    .line 44
    .line 45
    :cond_4
    const/16 v0, 0x140

    .line 46
    .line 47
    if-gt v0, p1, :cond_6

    .line 48
    .line 49
    const/16 v0, 0x168

    .line 50
    .line 51
    if-ge p1, v0, :cond_6

    .line 52
    .line 53
    :cond_5
    move v3, v6

    .line 54
    goto :goto_0

    .line 55
    :cond_6
    const/16 v0, 0x32

    .line 56
    .line 57
    if-gt v0, p1, :cond_8

    .line 58
    .line 59
    const/16 v0, 0x82

    .line 60
    .line 61
    if-ge p1, v0, :cond_8

    .line 62
    .line 63
    :cond_7
    move v3, v5

    .line 64
    goto :goto_0

    .line 65
    :cond_8
    const/16 v0, 0x8c

    .line 66
    .line 67
    if-gt v0, p1, :cond_a

    .line 68
    .line 69
    const/16 v0, 0xdc

    .line 70
    .line 71
    if-ge p1, v0, :cond_a

    .line 72
    .line 73
    :cond_9
    move v3, v4

    .line 74
    goto :goto_0

    .line 75
    :cond_a
    const/16 v0, 0xe6

    .line 76
    .line 77
    if-gt v0, p1, :cond_b

    .line 78
    .line 79
    const/16 v0, 0x136

    .line 80
    .line 81
    if-lt p1, v0, :cond_c

    .line 82
    .line 83
    :cond_b
    iget v3, v1, Lig2;->e:I

    .line 84
    .line 85
    :cond_c
    :goto_0
    iget-object p0, p0, Lhg2;->a:Lig2;

    .line 86
    .line 87
    iget p1, p0, Lig2;->e:I

    .line 88
    .line 89
    if-eq p1, v3, :cond_d

    .line 90
    .line 91
    iput v3, p0, Lig2;->e:I

    .line 92
    .line 93
    iget-object p1, p0, Lig2;->a:Ljava/lang/Object;

    .line 94
    .line 95
    monitor-enter p1

    .line 96
    :try_start_0
    iget-object p0, p0, Lig2;->d:Ljava/util/LinkedHashMap;

    .line 97
    .line 98
    invoke-virtual {p0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 103
    .line 104
    .line 105
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 106
    monitor-exit p1

    .line 107
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 108
    .line 109
    .line 110
    move-result-object p0

    .line 111
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 112
    .line 113
    .line 114
    move-result p1

    .line 115
    if-eqz p1, :cond_d

    .line 116
    .line 117
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    move-result-object p1

    .line 121
    check-cast p1, Lgg2;

    .line 122
    .line 123
    invoke-virtual {p1, v3}, Lgg2;->a(I)V

    .line 124
    .line 125
    .line 126
    goto :goto_1

    .line 127
    :catchall_0
    move-exception p0

    .line 128
    monitor-exit p1

    .line 129
    throw p0

    .line 130
    :cond_d
    return-void
.end method
