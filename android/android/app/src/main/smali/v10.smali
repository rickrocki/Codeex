.class public final Lv10;
.super Lo;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final h:Lxk2;

.field public final i:Lxf1;

.field public final synthetic j:B


# direct methods
.method public constructor <init>(Lh62;Lxk2;Lxf1;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lv10;->j:B

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Lo;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object p2, p0, Lv10;->h:Lxk2;

    .line 10
    .line 11
    iput-object p3, p0, Lv10;->i:Lxf1;

    .line 12
    .line 13
    invoke-static {}, Lqy0;->c()V

    .line 14
    .line 15
    .line 16
    iget-object p4, p2, Lth;->f:Ljava/util/HashMap;

    .line 17
    .line 18
    iput-object p4, p0, Lo;->a:Ljava/util/HashMap;

    .line 19
    .line 20
    invoke-static {}, Lqy0;->c()V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p3, p2}, Lxf1;->c(Li62;)V

    .line 24
    .line 25
    .line 26
    invoke-static {}, Lqy0;->c()V

    .line 27
    .line 28
    .line 29
    new-instance p3, Lf0;

    .line 30
    .line 31
    const/4 p4, 0x0

    .line 32
    invoke-direct {p3, p0, p4}, Lf0;-><init>(Ljava/lang/Object;B)V

    .line 33
    .line 34
    .line 35
    invoke-interface {p1, p3, p2}, Lh62;->a(Ly50;Li62;)V

    .line 36
    .line 37
    .line 38
    return-void
.end method


# virtual methods
.method public final b(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-byte p0, p0, Lv10;->j:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    return-void

    .line 7
    :pswitch_0
    check-cast p1, Lx10;

    .line 8
    .line 9
    invoke-static {p1}, Lx10;->j(Lx10;)V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final close()Z
    .locals 1

    .line 1
    invoke-super {p0}, Lo;->close()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    invoke-virtual {p0}, Lo;->f()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-nez v0, :cond_1

    .line 14
    .line 15
    iget-object v0, p0, Lv10;->i:Lxf1;

    .line 16
    .line 17
    iget-object p0, p0, Lv10;->h:Lxk2;

    .line 18
    .line 19
    invoke-virtual {v0, p0}, Lxf1;->h(Li62;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Lth;->e()V

    .line 23
    .line 24
    .line 25
    :cond_1
    const/4 p0, 0x1

    .line 26
    return p0
.end method

.method public final getResult()Ljava/lang/Object;
    .locals 1

    .line 1
    iget-byte v0, p0, Lv10;->j:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Lo;->getResult()Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    invoke-super {p0}, Lo;->getResult()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lx10;

    .line 16
    .line 17
    invoke-static {p0}, Lx10;->h(Lx10;)Lx10;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final m(Ljava/lang/Object;ILi62;)V
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    and-int/2addr p2, v0

    .line 6
    if-eq p2, v0, :cond_0

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    :cond_0
    check-cast p3, Lth;

    .line 10
    .line 11
    iget-object p2, p3, Lth;->f:Ljava/util/HashMap;

    .line 12
    .line 13
    invoke-virtual {p0, p1, v0, p2}, Lo;->j(Ljava/lang/Object;ZLjava/util/HashMap;)Z

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    if-eqz p1, :cond_1

    .line 18
    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    iget-object p1, p0, Lv10;->i:Lxf1;

    .line 22
    .line 23
    iget-object p0, p0, Lv10;->h:Lxk2;

    .line 24
    .line 25
    invoke-virtual {p1, p0}, Lxf1;->g(Li62;)V

    .line 26
    .line 27
    .line 28
    :cond_1
    return-void
.end method
