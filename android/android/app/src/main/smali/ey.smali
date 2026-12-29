.class public final Ley;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lwq;


# instance fields
.field public final synthetic a:Luy;

.field public final synthetic b:I

.field public final synthetic c:I


# direct methods
.method public constructor <init>(Luy;II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ley;->a:Luy;

    .line 5
    .line 6
    iput p2, p0, Ley;->b:I

    .line 7
    .line 8
    iput p3, p0, Ley;->c:I

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a()Lom1;
    .locals 8

    .line 1
    iget-object v3, p0, Ley;->a:Luy;

    .line 2
    .line 3
    iget-object v0, v3, Luy;->e:Ly33;

    .line 4
    .line 5
    iget-object v7, v0, Ly33;->a:Ln60;

    .line 6
    .line 7
    iget v4, p0, Ley;->b:I

    .line 8
    .line 9
    iget v5, p0, Ley;->c:I

    .line 10
    .line 11
    new-instance v1, Lcn;

    .line 12
    .line 13
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    new-instance p0, Lhe2;

    .line 17
    .line 18
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 19
    .line 20
    .line 21
    iput-object p0, v1, Lcn;->c:Lhe2;

    .line 22
    .line 23
    new-instance p0, Lfn;

    .line 24
    .line 25
    invoke-direct {p0, v1}, Lfn;-><init>(Lcn;)V

    .line 26
    .line 27
    .line 28
    iput-object p0, v1, Lcn;->b:Lfn;

    .line 29
    .line 30
    const-class v0, Ldy;

    .line 31
    .line 32
    iput-object v0, v1, Lcn;->a:Ljava/lang/Object;

    .line 33
    .line 34
    :try_start_0
    new-instance v0, Lay;

    .line 35
    .line 36
    const/4 v2, 0x0

    .line 37
    const/4 v6, 0x1

    .line 38
    invoke-direct/range {v0 .. v6}, Lay;-><init>(Lcn;Lq60;Luy;IIB)V

    .line 39
    .line 40
    .line 41
    const/4 v2, 0x3

    .line 42
    const/4 v3, 0x0

    .line 43
    invoke-static {v7, v3, v3, v0, v2}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    iput-object v0, v1, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    .line 49
    return-object p0

    .line 50
    :catch_0
    move-exception v0

    .line 51
    invoke-virtual {p0, v0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 52
    .line 53
    .line 54
    return-object p0
.end method

.method public final b()Lom1;
    .locals 8

    .line 1
    iget-object v3, p0, Ley;->a:Luy;

    .line 2
    .line 3
    iget-object v0, v3, Luy;->e:Ly33;

    .line 4
    .line 5
    iget-object v7, v0, Ly33;->a:Ln60;

    .line 6
    .line 7
    iget v4, p0, Ley;->b:I

    .line 8
    .line 9
    iget v5, p0, Ley;->c:I

    .line 10
    .line 11
    new-instance v1, Lcn;

    .line 12
    .line 13
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    new-instance p0, Lhe2;

    .line 17
    .line 18
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 19
    .line 20
    .line 21
    iput-object p0, v1, Lcn;->c:Lhe2;

    .line 22
    .line 23
    new-instance p0, Lfn;

    .line 24
    .line 25
    invoke-direct {p0, v1}, Lfn;-><init>(Lcn;)V

    .line 26
    .line 27
    .line 28
    iput-object p0, v1, Lcn;->b:Lfn;

    .line 29
    .line 30
    const-class v0, Lcy;

    .line 31
    .line 32
    iput-object v0, v1, Lcn;->a:Ljava/lang/Object;

    .line 33
    .line 34
    :try_start_0
    new-instance v0, Lay;

    .line 35
    .line 36
    const/4 v2, 0x0

    .line 37
    const/4 v6, 0x0

    .line 38
    invoke-direct/range {v0 .. v6}, Lay;-><init>(Lcn;Lq60;Luy;IIB)V

    .line 39
    .line 40
    .line 41
    const/4 v2, 0x3

    .line 42
    const/4 v3, 0x0

    .line 43
    invoke-static {v7, v3, v3, v0, v2}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    iput-object v0, v1, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    .line 49
    return-object p0

    .line 50
    :catch_0
    move-exception v0

    .line 51
    invoke-virtual {p0, v0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 52
    .line 53
    .line 54
    return-object p0
.end method
