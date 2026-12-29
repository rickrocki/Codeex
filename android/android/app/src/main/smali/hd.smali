.class public final Lhd;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldx1;


# static fields
.field public static final a:Lhd;

.field public static final b:Lcr0;

.field public static final c:Lcr0;

.field public static final d:Lcr0;

.field public static final e:Lcr0;

.field public static final f:Lcr0;

.field public static final g:Lcr0;

.field public static final h:Lcr0;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lhd;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lhd;->a:Lhd;

    .line 7
    .line 8
    const-string v0, "requestTimeMs"

    .line 9
    .line 10
    invoke-static {v0}, Lcr0;->c(Ljava/lang/String;)Lcr0;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    sput-object v0, Lhd;->b:Lcr0;

    .line 15
    .line 16
    const-string v0, "requestUptimeMs"

    .line 17
    .line 18
    invoke-static {v0}, Lcr0;->c(Ljava/lang/String;)Lcr0;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    sput-object v0, Lhd;->c:Lcr0;

    .line 23
    .line 24
    const-string v0, "clientInfo"

    .line 25
    .line 26
    invoke-static {v0}, Lcr0;->c(Ljava/lang/String;)Lcr0;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    sput-object v0, Lhd;->d:Lcr0;

    .line 31
    .line 32
    const-string v0, "logSource"

    .line 33
    .line 34
    invoke-static {v0}, Lcr0;->c(Ljava/lang/String;)Lcr0;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    sput-object v0, Lhd;->e:Lcr0;

    .line 39
    .line 40
    const-string v0, "logSourceName"

    .line 41
    .line 42
    invoke-static {v0}, Lcr0;->c(Ljava/lang/String;)Lcr0;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    sput-object v0, Lhd;->f:Lcr0;

    .line 47
    .line 48
    const-string v0, "logEvent"

    .line 49
    .line 50
    invoke-static {v0}, Lcr0;->c(Ljava/lang/String;)Lcr0;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    sput-object v0, Lhd;->g:Lcr0;

    .line 55
    .line 56
    const-string v0, "qosTier"

    .line 57
    .line 58
    invoke-static {v0}, Lcr0;->c(Ljava/lang/String;)Lcr0;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    sput-object v0, Lhd;->h:Lcr0;

    .line 63
    .line 64
    return-void
.end method


# virtual methods
.method public final encode(Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 2

    .line 1
    check-cast p1, Lun1;

    .line 2
    .line 3
    check-cast p2, Lex1;

    .line 4
    .line 5
    move-object p0, p1

    .line 6
    check-cast p0, Lwe;

    .line 7
    .line 8
    iget-wide v0, p0, Lwe;->a:J

    .line 9
    .line 10
    sget-object p0, Lhd;->b:Lcr0;

    .line 11
    .line 12
    invoke-interface {p2, p0, v0, v1}, Lex1;->add(Lcr0;J)Lex1;

    .line 13
    .line 14
    .line 15
    check-cast p1, Lwe;

    .line 16
    .line 17
    iget-wide v0, p1, Lwe;->b:J

    .line 18
    .line 19
    sget-object p0, Lhd;->c:Lcr0;

    .line 20
    .line 21
    invoke-interface {p2, p0, v0, v1}, Lex1;->add(Lcr0;J)Lex1;

    .line 22
    .line 23
    .line 24
    sget-object p0, Lhd;->d:Lcr0;

    .line 25
    .line 26
    iget-object v0, p1, Lwe;->c:Lbe;

    .line 27
    .line 28
    invoke-interface {p2, p0, v0}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 29
    .line 30
    .line 31
    sget-object p0, Lhd;->e:Lcr0;

    .line 32
    .line 33
    iget-object v0, p1, Lwe;->d:Ljava/lang/Integer;

    .line 34
    .line 35
    invoke-interface {p2, p0, v0}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 36
    .line 37
    .line 38
    sget-object p0, Lhd;->f:Lcr0;

    .line 39
    .line 40
    iget-object v0, p1, Lwe;->e:Ljava/lang/String;

    .line 41
    .line 42
    invoke-interface {p2, p0, v0}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 43
    .line 44
    .line 45
    sget-object p0, Lhd;->g:Lcr0;

    .line 46
    .line 47
    iget-object p1, p1, Lwe;->f:Ljava/util/ArrayList;

    .line 48
    .line 49
    invoke-interface {p2, p0, p1}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 50
    .line 51
    .line 52
    sget-object p0, Lhd;->h:Lcr0;

    .line 53
    .line 54
    sget-object p1, Ls72;->W:Ls72;

    .line 55
    .line 56
    invoke-interface {p2, p0, p1}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 57
    .line 58
    .line 59
    return-void
.end method
