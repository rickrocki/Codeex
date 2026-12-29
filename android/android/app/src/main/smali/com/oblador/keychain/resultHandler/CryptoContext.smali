.class public final Lcom/oblador/keychain/resultHandler/CryptoContext;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final alias:Ljava/lang/String;

.field private final key:Ljava/security/Key;

.field private final operation:Lcom/oblador/keychain/resultHandler/CryptoOperation;

.field private final password:[B

.field private final username:[B


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/security/Key;[B[BLcom/oblador/keychain/resultHandler/CryptoOperation;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->alias:Ljava/lang/String;

    .line 20
    .line 21
    iput-object p2, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->key:Ljava/security/Key;

    .line 22
    .line 23
    iput-object p3, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->password:[B

    .line 24
    .line 25
    iput-object p4, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->username:[B

    .line 26
    .line 27
    iput-object p5, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->operation:Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 28
    .line 29
    return-void
.end method

.method public static synthetic copy$default(Lcom/oblador/keychain/resultHandler/CryptoContext;Ljava/lang/String;Ljava/security/Key;[B[BLcom/oblador/keychain/resultHandler/CryptoOperation;ILjava/lang/Object;)Lcom/oblador/keychain/resultHandler/CryptoContext;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->alias:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->key:Ljava/security/Key;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->password:[B

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->username:[B

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->operation:Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 30
    .line 31
    :cond_4
    move-object p6, p4

    .line 32
    move-object p7, p5

    .line 33
    move-object p4, p2

    .line 34
    move-object p5, p3

    .line 35
    move-object p2, p0

    .line 36
    move-object p3, p1

    .line 37
    invoke-virtual/range {p2 .. p7}, Lcom/oblador/keychain/resultHandler/CryptoContext;->copy(Ljava/lang/String;Ljava/security/Key;[B[BLcom/oblador/keychain/resultHandler/CryptoOperation;)Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->alias:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/security/Key;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->key:Ljava/security/Key;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->password:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->username:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Lcom/oblador/keychain/resultHandler/CryptoOperation;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->operation:Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;Ljava/security/Key;[B[BLcom/oblador/keychain/resultHandler/CryptoOperation;)Lcom/oblador/keychain/resultHandler/CryptoContext;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    new-instance p0, Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 17
    .line 18
    invoke-direct/range {p0 .. p5}, Lcom/oblador/keychain/resultHandler/CryptoContext;-><init>(Ljava/lang/String;Ljava/security/Key;[B[BLcom/oblador/keychain/resultHandler/CryptoOperation;)V

    .line 19
    .line 20
    .line 21
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/oblador/keychain/resultHandler/CryptoContext;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->alias:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/oblador/keychain/resultHandler/CryptoContext;->alias:Ljava/lang/String;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object v1, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->key:Ljava/security/Key;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/oblador/keychain/resultHandler/CryptoContext;->key:Ljava/security/Key;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-object v1, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->password:[B

    .line 36
    .line 37
    iget-object v3, p1, Lcom/oblador/keychain/resultHandler/CryptoContext;->password:[B

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-object v1, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->username:[B

    .line 47
    .line 48
    iget-object v3, p1, Lcom/oblador/keychain/resultHandler/CryptoContext;->username:[B

    .line 49
    .line 50
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-nez v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->operation:Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 58
    .line 59
    iget-object p1, p1, Lcom/oblador/keychain/resultHandler/CryptoContext;->operation:Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 60
    .line 61
    if-eq p0, p1, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    return v0
.end method

.method public final getAlias()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->alias:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getKey()Ljava/security/Key;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->key:Ljava/security/Key;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOperation()Lcom/oblador/keychain/resultHandler/CryptoOperation;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->operation:Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPassword()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->password:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUsername()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->username:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->alias:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget-object v1, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->key:Ljava/security/Key;

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->hashCode()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    add-int/2addr v1, v0

    .line 16
    mul-int/lit8 v1, v1, 0x1f

    .line 17
    .line 18
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->password:[B

    .line 19
    .line 20
    invoke-static {v0}, Ljava/util/Arrays;->hashCode([B)I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    add-int/2addr v0, v1

    .line 25
    mul-int/lit8 v0, v0, 0x1f

    .line 26
    .line 27
    iget-object v1, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->username:[B

    .line 28
    .line 29
    invoke-static {v1}, Ljava/util/Arrays;->hashCode([B)I

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    add-int/2addr v1, v0

    .line 34
    mul-int/lit8 v1, v1, 0x1f

    .line 35
    .line 36
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->operation:Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 37
    .line 38
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    add-int/2addr p0, v1

    .line 43
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->alias:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->key:Ljava/security/Key;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->password:[B

    .line 6
    .line 7
    invoke-static {v2}, Ljava/util/Arrays;->toString([B)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    iget-object v3, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->username:[B

    .line 12
    .line 13
    invoke-static {v3}, Ljava/util/Arrays;->toString([B)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/CryptoContext;->operation:Lcom/oblador/keychain/resultHandler/CryptoOperation;

    .line 18
    .line 19
    new-instance v4, Ljava/lang/StringBuilder;

    .line 20
    .line 21
    const-string v5, "CryptoContext(alias="

    .line 22
    .line 23
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", key="

    .line 30
    .line 31
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v0, ", password="

    .line 38
    .line 39
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string v0, ", username="

    .line 43
    .line 44
    const-string v1, ", operation="

    .line 45
    .line 46
    invoke-static {v4, v2, v0, v3, v1}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    const-string p0, ")"

    .line 53
    .line 54
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    return-object p0
.end method
