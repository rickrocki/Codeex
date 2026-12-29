.class public final Lvy1;
.super Ldk1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Landroidx/activity/a;


# direct methods
.method public synthetic constructor <init>(Landroidx/activity/a;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lvy1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lvy1;->X:Landroidx/activity/a;

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    invoke-direct {p0, p1}, Ldk1;-><init>(I)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget-byte v0, p0, Lvy1;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    iget-object p0, p0, Lvy1;->X:Landroidx/activity/a;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    check-cast p1, Lkg;

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, p0, Landroidx/activity/a;->c:Luy1;

    .line 17
    .line 18
    if-nez v0, :cond_2

    .line 19
    .line 20
    iget-object p0, p0, Landroidx/activity/a;->b:Lpa;

    .line 21
    .line 22
    invoke-virtual {p0}, Lpa;->b()I

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    invoke-virtual {p0, v0}, Ljava/util/AbstractList;->listIterator(I)Ljava/util/ListIterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    :cond_0
    invoke-interface {p0}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    if-eqz v0, :cond_1

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    move-object v3, v0

    .line 41
    check-cast v3, Luy1;

    .line 42
    .line 43
    invoke-virtual {v3}, Luy1;->isEnabled()Z

    .line 44
    .line 45
    .line 46
    move-result v3

    .line 47
    if-eqz v3, :cond_0

    .line 48
    .line 49
    move-object v2, v0

    .line 50
    :cond_1
    move-object v0, v2

    .line 51
    check-cast v0, Luy1;

    .line 52
    .line 53
    :cond_2
    if-eqz v0, :cond_3

    .line 54
    .line 55
    invoke-virtual {v0, p1}, Luy1;->handleOnBackProgressed(Lkg;)V

    .line 56
    .line 57
    .line 58
    :cond_3
    return-object v1

    .line 59
    :pswitch_0
    check-cast p1, Lkg;

    .line 60
    .line 61
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    iget-object v0, p0, Landroidx/activity/a;->b:Lpa;

    .line 65
    .line 66
    invoke-virtual {v0}, Lpa;->b()I

    .line 67
    .line 68
    .line 69
    move-result v3

    .line 70
    invoke-virtual {v0, v3}, Ljava/util/AbstractList;->listIterator(I)Ljava/util/ListIterator;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    :cond_4
    invoke-interface {v0}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 75
    .line 76
    .line 77
    move-result v3

    .line 78
    if-eqz v3, :cond_5

    .line 79
    .line 80
    invoke-interface {v0}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object v3

    .line 84
    move-object v4, v3

    .line 85
    check-cast v4, Luy1;

    .line 86
    .line 87
    invoke-virtual {v4}, Luy1;->isEnabled()Z

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    if-eqz v4, :cond_4

    .line 92
    .line 93
    move-object v2, v3

    .line 94
    :cond_5
    check-cast v2, Luy1;

    .line 95
    .line 96
    iget-object v0, p0, Landroidx/activity/a;->c:Luy1;

    .line 97
    .line 98
    if-eqz v0, :cond_6

    .line 99
    .line 100
    invoke-virtual {p0}, Landroidx/activity/a;->c()V

    .line 101
    .line 102
    .line 103
    :cond_6
    iput-object v2, p0, Landroidx/activity/a;->c:Luy1;

    .line 104
    .line 105
    if-eqz v2, :cond_7

    .line 106
    .line 107
    invoke-virtual {v2, p1}, Luy1;->handleOnBackStarted(Lkg;)V

    .line 108
    .line 109
    .line 110
    :cond_7
    return-object v1

    .line 111
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
