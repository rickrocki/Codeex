.class public final Led;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldx1;


# static fields
.field public static final a:Led;

.field public static final b:Lcr0;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Led;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Led;->a:Led;

    .line 7
    .line 8
    const-string v0, "logRequest"

    .line 9
    .line 10
    invoke-static {v0}, Lcr0;->c(Ljava/lang/String;)Lcr0;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    sput-object v0, Led;->b:Lcr0;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final encode(Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 0

    .line 1
    check-cast p1, Lai;

    .line 2
    .line 3
    check-cast p2, Lex1;

    .line 4
    .line 5
    check-cast p1, Lwd;

    .line 6
    .line 7
    iget-object p0, p1, Lwd;->a:Ljava/util/ArrayList;

    .line 8
    .line 9
    sget-object p1, Led;->b:Lcr0;

    .line 10
    .line 11
    invoke-interface {p2, p1, p0}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 12
    .line 13
    .line 14
    return-void
.end method
