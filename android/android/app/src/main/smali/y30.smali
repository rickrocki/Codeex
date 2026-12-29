.class public final synthetic Ly30;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgl1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Ly30;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ly30;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Ly30;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final d(Ljl1;Lwk1;)V
    .locals 1

    .line 1
    iget-byte p1, p0, Ly30;->W:B

    .line 2
    .line 3
    iget-object v0, p0, Ly30;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object p0, p0, Ly30;->X:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch p1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lbr1;

    .line 11
    .line 12
    check-cast v0, Lrr1;

    .line 13
    .line 14
    sget-object p1, Lwk1;->ON_DESTROY:Lwk1;

    .line 15
    .line 16
    if-ne p2, p1, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0, v0}, Lbr1;->b(Lrr1;)V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    :goto_0
    return-void

    .line 26
    :pswitch_0
    check-cast p0, Landroidx/activity/a;

    .line 27
    .line 28
    check-cast v0, Lh40;

    .line 29
    .line 30
    sget-object p1, Lwk1;->ON_CREATE:Lwk1;

    .line 31
    .line 32
    if-ne p2, p1, :cond_1

    .line 33
    .line 34
    invoke-static {v0}, Lc1;->b(Landroid/app/Activity;)Landroid/window/OnBackInvokedDispatcher;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    iput-object p1, p0, Landroidx/activity/a;->e:Landroid/window/OnBackInvokedDispatcher;

    .line 39
    .line 40
    iget-boolean p1, p0, Landroidx/activity/a;->g:Z

    .line 41
    .line 42
    invoke-virtual {p0, p1}, Landroidx/activity/a;->e(Z)V

    .line 43
    .line 44
    .line 45
    :cond_1
    return-void

    .line 46
    nop

    .line 47
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
