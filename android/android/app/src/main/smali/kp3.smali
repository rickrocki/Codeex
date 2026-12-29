.class public final Lkp3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldx1;


# static fields
.field public static final a:Lkp3;

.field public static final b:Lcr0;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lkp3;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lkp3;->a:Lkp3;

    .line 7
    .line 8
    new-instance v0, Lgh3;

    .line 9
    .line 10
    const/4 v1, 0x1

    .line 11
    invoke-direct {v0, v1}, Lgh3;-><init>(I)V

    .line 12
    .line 13
    .line 14
    const-class v1, Lrh3;

    .line 15
    .line 16
    invoke-static {v1, v0}, Les2;->o(Ljava/lang/Class;Lgh3;)Ljava/util/HashMap;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    new-instance v1, Lcr0;

    .line 21
    .line 22
    invoke-static {v0}, Les2;->p(Ljava/util/HashMap;)Ljava/util/Map;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    const-string v2, "api"

    .line 27
    .line 28
    invoke-direct {v1, v2, v0}, Lcr0;-><init>(Ljava/lang/String;Ljava/util/Map;)V

    .line 29
    .line 30
    .line 31
    sput-object v1, Lkp3;->b:Lcr0;

    .line 32
    .line 33
    return-void
.end method


# virtual methods
.method public final encode(Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 0

    .line 1
    check-cast p1, Lnw3;

    .line 2
    .line 3
    check-cast p2, Lex1;

    .line 4
    .line 5
    sget-object p0, Lkp3;->b:Lcr0;

    .line 6
    .line 7
    iget-object p1, p1, Lnw3;->a:Lmw3;

    .line 8
    .line 9
    invoke-interface {p2, p0, p1}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 10
    .line 11
    .line 12
    return-void
.end method
