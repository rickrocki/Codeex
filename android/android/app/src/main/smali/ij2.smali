.class public final Lij2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/lang/Object;

.field public final b:Lkotlin/jvm/functions/Function3;

.field public final c:Lkotlin/jvm/functions/Function3;

.field public final d:Ljava/lang/Object;

.field public final e:Lht2;

.field public final f:Ldl;

.field public g:Ljava/lang/Object;

.field public h:I

.field public final synthetic i:Lkj2;


# direct methods
.method public constructor <init>(Lkj2;Ljava/lang/Object;Lkotlin/jvm/functions/Function3;Lkotlin/jvm/functions/Function3;Ljava/lang/Object;Lht2;Ldl;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lij2;->i:Lkj2;

    .line 5
    .line 6
    iput-object p2, p0, Lij2;->a:Ljava/lang/Object;

    .line 7
    .line 8
    iput-object p3, p0, Lij2;->b:Lkotlin/jvm/functions/Function3;

    .line 9
    .line 10
    iput-object p4, p0, Lij2;->c:Lkotlin/jvm/functions/Function3;

    .line 11
    .line 12
    iput-object p5, p0, Lij2;->d:Ljava/lang/Object;

    .line 13
    .line 14
    iput-object p6, p0, Lij2;->e:Lht2;

    .line 15
    .line 16
    iput-object p7, p0, Lij2;->f:Ldl;

    .line 17
    .line 18
    const/4 p1, -0x1

    .line 19
    iput p1, p0, Lij2;->h:I

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final a(Lkj2;Ljava/lang/Object;)Lkotlin/jvm/functions/Function3;
    .locals 1

    .line 1
    iget-object v0, p0, Lij2;->f:Ldl;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lij2;->d:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-virtual {v0, p1, p0, p2}, Ldl;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lkotlin/jvm/functions/Function3;

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return-object p0
.end method

.method public final b()V
    .locals 2

    .line 1
    iget-object v0, p0, Lij2;->g:Ljava/lang/Object;

    .line 2
    .line 3
    instance-of v1, v0, Lfj2;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    check-cast v0, Lfj2;

    .line 8
    .line 9
    iget v1, p0, Lij2;->h:I

    .line 10
    .line 11
    iget-object p0, p0, Lij2;->i:Lkj2;

    .line 12
    .line 13
    iget-object p0, p0, Lkj2;->W:Lg70;

    .line 14
    .line 15
    invoke-virtual {v0, v1, p0}, Lfj2;->g(ILg70;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    instance-of p0, v0, Lpg0;

    .line 20
    .line 21
    if-eqz p0, :cond_1

    .line 22
    .line 23
    check-cast v0, Lpg0;

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    const/4 v0, 0x0

    .line 27
    :goto_0
    if-eqz v0, :cond_2

    .line 28
    .line 29
    invoke-interface {v0}, Lpg0;->dispose()V

    .line 30
    .line 31
    .line 32
    :cond_2
    return-void
.end method
