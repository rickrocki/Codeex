.class public final Lwi1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lak2;


# static fields
.field public static final b:Lwi1;

.field public static final c:Ljava/lang/String;


# instance fields
.field public final synthetic a:Ltl1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lwi1;

    .line 2
    .line 3
    invoke-direct {v0}, Lwi1;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lwi1;->b:Lwi1;

    .line 7
    .line 8
    const-string v0, "kotlinx.serialization.json.JsonObject"

    .line 9
    .line 10
    sput-object v0, Lwi1;->c:Ljava/lang/String;

    .line 11
    .line 12
    return-void
.end method

.method public constructor <init>()V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lpq2;->a:Lpq2;

    .line 5
    .line 6
    sget-object v0, Lki1;->a:Lki1;

    .line 7
    .line 8
    sget-object v0, Lpq2;->a:Lpq2;

    .line 9
    .line 10
    sget-object v0, Lki1;->a:Lki1;

    .line 11
    .line 12
    new-instance v0, Ltl1;

    .line 13
    .line 14
    sget-object v1, Lpq2;->b:Lo52;

    .line 15
    .line 16
    sget-object v2, Lki1;->b:Lbk2;

    .line 17
    .line 18
    invoke-direct {v0, v1, v2}, Ltl1;-><init>(Lak2;Lak2;)V

    .line 19
    .line 20
    .line 21
    iput-object v0, p0, Lwi1;->a:Ltl1;

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final a()Ljava/lang/String;
    .locals 0

    .line 1
    sget-object p0, Lwi1;->c:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final c()V
    .locals 0

    .line 1
    return-void
.end method

.method public final d(Ljava/lang/String;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lwi1;->a:Ltl1;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Ltl1;->d(Ljava/lang/String;)I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public final e()Lmx3;
    .locals 0

    .line 1
    sget-object p0, Lar2;->d:Lar2;

    .line 2
    .line 3
    return-object p0
.end method

.method public final f()I
    .locals 0

    .line 1
    const/4 p0, 0x2

    .line 2
    return p0
.end method

.method public final g(I)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getAnnotations()Ljava/util/List;
    .locals 0

    .line 1
    sget-object p0, Lvk0;->W:Lvk0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final h(I)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lwi1;->a:Ltl1;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ltl1;->h(I)Ljava/util/List;

    .line 4
    .line 5
    .line 6
    sget-object p0, Lvk0;->W:Lvk0;

    .line 7
    .line 8
    return-object p0
.end method

.method public final i(I)Lak2;
    .locals 0

    .line 1
    iget-object p0, p0, Lwi1;->a:Ltl1;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ltl1;->i(I)Lak2;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final isInline()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final j(I)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lwi1;->a:Ltl1;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ltl1;->j(I)Z

    .line 4
    .line 5
    .line 6
    const/4 p0, 0x0

    .line 7
    return p0
.end method
