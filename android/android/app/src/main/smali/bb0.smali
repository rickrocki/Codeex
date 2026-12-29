.class public final Lbb0;
.super Luh;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lbb0;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lbb0;->b:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final e()V
    .locals 0

    .line 1
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 1

    .line 1
    iget-byte v0, p0, Lbb0;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Lbb0;->b:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lu32;

    .line 9
    .line 10
    invoke-virtual {p0}, Lu32;->j()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 17
    .line 18
    check-cast p0, Ldh;

    .line 19
    .line 20
    invoke-virtual {p0}, Ldh;->a()V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void

    .line 24
    :pswitch_0
    check-cast p0, Lfn1;

    .line 25
    .line 26
    invoke-virtual {p0}, Lvo2;->a()V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :pswitch_1
    check-cast p0, Lhn1;

    .line 31
    .line 32
    invoke-virtual {p0}, Lvo2;->a()V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :pswitch_2
    check-cast p0, Lfn1;

    .line 37
    .line 38
    invoke-virtual {p0}, Lvo2;->a()V

    .line 39
    .line 40
    .line 41
    return-void

    .line 42
    :pswitch_3
    check-cast p0, Ldn1;

    .line 43
    .line 44
    invoke-virtual {p0}, Lvo2;->a()V

    .line 45
    .line 46
    .line 47
    return-void

    .line 48
    :pswitch_4
    check-cast p0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 49
    .line 50
    const/4 v0, 0x1

    .line 51
    invoke-virtual {p0, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 52
    .line 53
    .line 54
    :pswitch_5
    return-void

    .line 55
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final b()V
    .locals 1

    .line 1
    iget-byte v0, p0, Lbb0;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    return-void

    .line 7
    :pswitch_0
    iget-object p0, p0, Lbb0;->b:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Lcb0;

    .line 10
    .line 11
    iget-object v0, p0, Lcb0;->c:Li62;

    .line 12
    .line 13
    check-cast v0, Lth;

    .line 14
    .line 15
    invoke-virtual {v0}, Lth;->f()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    iget-object v0, p0, Lcb0;->c:Li62;

    .line 22
    .line 23
    check-cast v0, Lth;

    .line 24
    .line 25
    iget-object v0, v0, Lth;->l:Lvc1;

    .line 26
    .line 27
    iget-object v0, v0, Lvc1;->t:Lmm;

    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    iget-object p0, p0, Lcb0;->h:Lfh1;

    .line 33
    .line 34
    invoke-virtual {p0}, Lfh1;->d()Z

    .line 35
    .line 36
    .line 37
    :cond_0
    return-void

    .line 38
    nop

    .line 39
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
