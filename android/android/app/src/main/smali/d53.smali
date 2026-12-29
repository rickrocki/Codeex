.class public final synthetic Ld53;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lj53;

.field public final synthetic X:Lts2;

.field public final synthetic Y:Lgt;

.field public final synthetic Z:Lk53;

.field public final synthetic a0:Ljx2;

.field public final synthetic b0:Z


# direct methods
.method public synthetic constructor <init>(Lj53;Lts2;Lgt;Lk53;Ljx2;Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ld53;->W:Lj53;

    .line 5
    .line 6
    iput-object p2, p0, Ld53;->X:Lts2;

    .line 7
    .line 8
    iput-object p3, p0, Ld53;->Y:Lgt;

    .line 9
    .line 10
    iput-object p4, p0, Ld53;->Z:Lk53;

    .line 11
    .line 12
    iput-object p5, p0, Ld53;->a0:Ljx2;

    .line 13
    .line 14
    iput-boolean p6, p0, Ld53;->b0:Z

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-object v0, p0, Ld53;->W:Lj53;

    .line 2
    .line 3
    invoke-virtual {v0}, Lk23;->e()Lgt;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    iget-object v2, p0, Ld53;->Y:Lgt;

    .line 8
    .line 9
    if-ne v2, v1, :cond_0

    .line 10
    .line 11
    iget-boolean v1, v0, Lk23;->a:Z

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    iget-object v3, p0, Ld53;->X:Lts2;

    .line 17
    .line 18
    invoke-virtual {v3, v2, v1}, Lts2;->d(Lgt;Z)Lct2;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    iput-object v1, v0, Lj53;->A:Lct2;

    .line 23
    .line 24
    sget-object v1, Lk53;->X:Lce;

    .line 25
    .line 26
    iget-object v2, p0, Ld53;->Z:Lk53;

    .line 27
    .line 28
    invoke-interface {v2, v1}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    check-cast v1, Lv53;

    .line 33
    .line 34
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    iget-object v2, v0, Lj53;->A:Lct2;

    .line 38
    .line 39
    iget-object v3, p0, Ld53;->a0:Ljx2;

    .line 40
    .line 41
    iget-boolean p0, p0, Ld53;->b0:Z

    .line 42
    .line 43
    invoke-interface {v1, v2, v3, p0}, Lv53;->i(Lct2;Ljx2;Z)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v0}, Lj53;->R()V

    .line 47
    .line 48
    .line 49
    :cond_0
    return-void
.end method
