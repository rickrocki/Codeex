.class public final synthetic Ldb1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljk2;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Lk23;

.field public final synthetic c:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Lk23;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Ldb1;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Ldb1;->b:Lk23;

    .line 4
    .line 5
    iput-object p2, p0, Ldb1;->c:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a(Llk2;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Ldb1;->a:B

    .line 2
    .line 3
    iget-object v1, p0, Ldb1;->c:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object p0, p0, Ldb1;->b:Lk23;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lrs1;

    .line 11
    .line 12
    check-cast v1, Landroid/util/Size;

    .line 13
    .line 14
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0, v1}, Lrs1;->K(Landroid/util/Size;)Lhk2;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1}, Lhk2;->b()Llk2;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-static {p1}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    invoke-virtual {p0, p1}, Lk23;->H(Ljava/util/List;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0}, Lk23;->s()V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :pswitch_0
    check-cast p0, Ljb1;

    .line 37
    .line 38
    check-cast v1, Llb1;

    .line 39
    .line 40
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    if-eqz p1, :cond_2

    .line 45
    .line 46
    invoke-static {}, Lny3;->a()V

    .line 47
    .line 48
    .line 49
    iget-object p1, p0, Ljb1;->D:Lik2;

    .line 50
    .line 51
    const/4 v0, 0x0

    .line 52
    if-eqz p1, :cond_0

    .line 53
    .line 54
    invoke-virtual {p1}, Lik2;->b()V

    .line 55
    .line 56
    .line 57
    iput-object v0, p0, Ljb1;->D:Lik2;

    .line 58
    .line 59
    :cond_0
    iget-object p1, p0, Ljb1;->C:Lvd1;

    .line 60
    .line 61
    if-eqz p1, :cond_1

    .line 62
    .line 63
    invoke-virtual {p1}, Lzc0;->a()V

    .line 64
    .line 65
    .line 66
    iput-object v0, p0, Ljb1;->C:Lvd1;

    .line 67
    .line 68
    :cond_1
    invoke-virtual {v1}, Llb1;->d()V

    .line 69
    .line 70
    .line 71
    invoke-virtual {p0}, Lk23;->g()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    iget-object p1, p0, Lk23;->i:Lm33;

    .line 75
    .line 76
    check-cast p1, Lnb1;

    .line 77
    .line 78
    iget-object v0, p0, Lk23;->j:Lqf;

    .line 79
    .line 80
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    invoke-virtual {p0, p1, v0}, Ljb1;->L(Lnb1;Lqf;)Lhk2;

    .line 84
    .line 85
    .line 86
    move-result-object p1

    .line 87
    iput-object p1, p0, Ljb1;->B:Lhk2;

    .line 88
    .line 89
    invoke-virtual {p1}, Lhk2;->b()Llk2;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    new-instance v0, Ljava/util/ArrayList;

    .line 98
    .line 99
    const/4 v1, 0x1

    .line 100
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 101
    .line 102
    .line 103
    const/4 v1, 0x0

    .line 104
    aget-object p1, p1, v1

    .line 105
    .line 106
    invoke-static {p1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 110
    .line 111
    .line 112
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 113
    .line 114
    .line 115
    move-result-object p1

    .line 116
    invoke-virtual {p0, p1}, Lk23;->H(Ljava/util/List;)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {p0}, Lk23;->s()V

    .line 120
    .line 121
    .line 122
    :cond_2
    return-void

    .line 123
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
